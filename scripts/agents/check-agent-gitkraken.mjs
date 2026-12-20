import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { findGitKraken } from "../../hooks/shared-gitkraken.mjs";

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
    const run = (args, input = "") => spawnSync(process.execPath, ["hooks/shared-gitkraken.mjs", ...args], {
      env, input, encoding: "utf8", timeout: 10000,
    });
    const result = run(["mcp"], '{"id":1}\n');
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), {
      args: ["mcp", "--readonly", "--no-telemetry"], input: '{"id":1}\n',
    });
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

test("both agents register the common launcher and lifecycle hooks", () => {
  const mcp = JSON.parse(readFileSync(".mcp.json", "utf8")).mcpServers.gitkraken;
  assert.equal(mcp.command, "sh");
  assert.deepEqual(mcp.args, ["-c", 'exec node "$(git rev-parse --show-toplevel)/hooks/shared-gitkraken.mjs" mcp']);
  const codex = readFileSync(".codex/config.toml", "utf8");
  assert.ok(codex.includes("[mcp_servers.gitkraken]"));
  assert.ok(codex.includes(mcp.args[1]));
  for (const [file, host] of [[".claude/settings.json", "claude-code"], [".codex/hooks.json", "codex"]]) {
    const config = JSON.parse(readFileSync(file, "utf8"));
    for (const event of ["SessionStart", "UserPromptSubmit", "PreToolUse", "PostToolUse", "PermissionRequest", "Stop", "SessionEnd"]) {
      const hooks = config.hooks[event].flatMap((entry) => entry.hooks);
      assert.equal(hooks.filter((hook) => hook.command.endsWith(`shared-gitkraken.mjs\" hook ${host}`)).length, 1, `${file}: ${event}`);
      assert.ok(hooks.every((hook) => !hook.command.includes("--blocking")));
    }
  }
});
