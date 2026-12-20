import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import test from "node:test";
import { findGitKraken } from "../../hooks/shared-gitkraken.mjs";
import { fromRepo, repoRoot } from "../lib/repo-paths.mjs";

test("GitKraken launcher preserves MCP transport and hook input", { skip: process.platform === "win32" }, () => {
  const directory = mkdtempSync(join(tmpdir(), "codigdex gitkraken "));
  try {
    const executable = join(directory, "gk");
    writeFileSync(executable, `#!/usr/bin/env node
let input = '';
for await (const chunk of process.stdin) input += chunk;
console.log(JSON.stringify({args: process.argv.slice(2), input}));
`, { mode: 0o755 });
    const env = { ...process.env, GK_EXECUTABLE: executable };
    assert.equal(findGitKraken({ env }), executable);
    assert.equal(findGitKraken({ env: { PATH: directory }, platform: "linux" }), executable);
    const run = (args, input = "") => spawnSync(process.execPath, [fromRepo("hooks/shared-gitkraken.mjs"), ...args], {
      env, input, cwd: repoRoot, encoding: "utf8", timeout: 10000,
    });
    const result = run(["mcp"], '{"id":1}\n');
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), {
      args: ["mcp", "--readonly", "--no-telemetry"], input: '{"id":1}\n',
    });
    const directoryCandidate = join(directory, "directory candidate");
    mkdirSync(directoryCandidate);
    assert.equal(findGitKraken({ env: { GK_EXECUTABLE: directoryCandidate } }), undefined);
    const shadowPath = join(directory, "shadow");
    mkdirSync(join(shadowPath, "gk"), { recursive: true });
    assert.equal(findGitKraken({ env: { PATH: shadowPath }, platform: "linux" }), undefined);
    for (const host of ["codex", "claude-code"]) {
      const output = join(directory, `${host}.json`);
      writeFileSync(executable, `#!/usr/bin/env node
import {writeFileSync} from 'node:fs';
let input = '';
for await (const chunk of process.stdin) input += chunk;
writeFileSync(${JSON.stringify(output)}, JSON.stringify({args:process.argv.slice(2),input}));
console.log('must not become a hook decision');
process.exitCode = 2;
`, { mode: 0o755 });
      const hook = run(["hook", host], '{"hook_event_name":"Stop"}');
      assert.equal(hook.status, 0, hook.stderr);
      assert.equal(hook.stdout, "");
      assert.deepEqual(JSON.parse(readFileSync(output, "utf8")), {
        args: ["ai", "hook", "run", "--host", host, "--no-telemetry"],
        input: '{"hook_event_name":"Stop"}',
      });
      const largeInput = JSON.stringify({ hook_event_name: "PreToolUse", tool_input: { content: "x".repeat(1024 * 1024) } });
      const largeHook = run(["hook", host], largeInput);
      assert.equal(largeHook.status, 0, largeHook.stderr);
      assert.equal(largeHook.stdout, "");
      assert.equal(JSON.parse(readFileSync(output, "utf8")).input, largeInput);
    }
    writeFileSync(executable, "#!/usr/bin/env node\nprocess.on('SIGTERM', () => {}); setInterval(() => {}, 1000);\n", { mode: 0o755 });
    assert.equal(run(["hook", "codex"]).status, 0, "a stalled observer must not block the agent");
    env.GK_EXECUTABLE = join(directory, "missing");
    assert.equal(run(["mcp"]).status, 1);
    assert.equal(run(["hook", "codex"]).status, 0);
    assert.equal(run(["hook", "unknown"]).status, 1);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("MCP launcher reaps a child that ignores repeated termination signals", { skip: process.platform === "win32", timeout: 10000 }, async () => {
  const directory = mkdtempSync(join(tmpdir(), "codigdex gitkraken signals "));
  let launcher;
  let childPid;
  try {
    const executable = join(directory, "gk");
    writeFileSync(executable, `#!/usr/bin/env node
process.on('SIGTERM', () => {});
process.on('SIGINT', () => {});
console.log(process.pid);
setInterval(() => {}, 1000);
`, { mode: 0o755 });
    launcher = spawn(process.execPath, [fromRepo("hooks/shared-gitkraken.mjs"), "mcp"], {
      cwd: repoRoot, env: { ...process.env, GK_EXECUTABLE: executable }, stdio: ["ignore", "pipe", "pipe"],
    });
    const [ready] = await once(launcher.stdout, "data", { signal: AbortSignal.timeout(2000) });
    childPid = Number(ready.toString().trim());
    assert.ok(Number.isInteger(childPid) && childPid > 0);
    const close = once(launcher, "close", { signal: AbortSignal.timeout(5000) });
    launcher.kill("SIGTERM");
    launcher.kill("SIGINT");
    const [code, signal] = await close;
    assert.equal(signal, null, "repeated signals must not kill the launcher before its child");
    assert.equal(code, 1);
    assert.throws(() => process.kill(childPid, 0), { code: "ESRCH" });
  } finally {
    launcher?.kill("SIGKILL");
    if (childPid) {
      try { process.kill(childPid, "SIGKILL"); } catch (error) { if (error.code !== "ESRCH") throw error; }
    }
    rmSync(directory, { recursive: true, force: true });
  }
});

test("both agents register the common launcher and lifecycle hooks", () => {
  const mcp = JSON.parse(readFileSync(fromRepo(".mcp.json"), "utf8")).mcpServers.gitkraken;
  assert.equal(mcp.command, "sh");
  assert.deepEqual(mcp.args, ["-c", 'exec node "$(git rev-parse --show-toplevel)/hooks/shared-gitkraken.mjs" mcp']);
  const codex = readFileSync(fromRepo(".codex/config.toml"), "utf8");
  assert.ok(codex.includes("[mcp_servers.gitkraken]"));
  assert.ok(codex.includes(mcp.args[1]));
  for (const [file, host] of [[".claude/settings.json", "claude-code"], [".codex/hooks.json", "codex"]]) {
    const config = JSON.parse(readFileSync(fromRepo(file), "utf8"));
    for (const event of ["SessionStart", "UserPromptSubmit", "PreToolUse", "PostToolUse", "PermissionRequest", "Stop", "SessionEnd"]) {
      const hooks = config.hooks[event].flatMap((entry) => entry.hooks);
      assert.equal(hooks.filter((hook) => hook.command.endsWith(`shared-gitkraken.mjs\" hook ${host}`)).length, 1, `${file}: ${event}`);
      assert.ok(hooks.every((hook) => !hook.command.includes("--blocking")));
    }
  }
});
