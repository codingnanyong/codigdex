import { accessSync, constants, statSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

export function findGitKraken({
  env = process.env,
  platform = process.platform,
  home = homedir(),
} = {}) {
  const executable = platform === "win32" ? "gk.exe" : "gk";
  const candidates = env.GK_EXECUTABLE
    ? [env.GK_EXECUTABLE]
    : [
        ...(env.PATH ?? "")
          .split(delimiter)
          .filter(Boolean)
          .map((directory) => join(directory, executable)),
        ...(platform === "darwin"
          ? [
              join(home, "Library/Application Support/Code/User/globalStorage/eamodio.gitlens/gk"),
              join(home, "Library/Application Support/Cursor/User/globalStorage/eamodio.gitlens/gk"),
              "/Applications/GitKraken.app/Contents/Resources/app.asar.unpacked/gkcli/gk",
              join(home, "Applications/GitKraken.app/Contents/Resources/app.asar.unpacked/gkcli/gk"),
            ]
          : []),
      ];
  return candidates.find((candidate) => {
    try {
      if (!statSync(candidate).isFile()) return false;
      accessSync(candidate, constants.X_OK);
      return true;
    } catch {
      return false;
    }
  });
}

export async function runGitKraken(args) {
  const isHook = args[0] === "hook";
  if (
    !(args.length === 1 && ["mcp", "check"].includes(args[0])) &&
    !(isHook && args.length === 2 && ["codex", "claude-code"].includes(args[1]))
  ) {
    process.stderr.write("Usage: node hooks/shared-gitkraken.mjs mcp|check|hook <codex|claude-code>\n");
    return 1;
  }
  const executable = findGitKraken();
  if (!executable) {
    process.stderr.write("GitKraken CLI not found. Install gk or set GK_EXECUTABLE to its executable path.\n");
    return isHook ? 0 : 1;
  }
  if (args[0] === "check") {
    process.stdout.write(`GitKraken CLI: ${executable}\n`);
    return 0;
  }
  const cliArgs = isHook
    ? ["ai", "hook", "run", "--host", args[1], "--no-telemetry"]
    : ["mcp", "--readonly", "--no-telemetry"];
  return new Promise((resolve) => {
    const child = spawn(executable, cliArgs, {
      // Hook output must not become an approval decision or agent context.
      stdio: isHook ? ["inherit", "ignore", "inherit"] : "inherit",
      timeout: isHook ? 4000 : undefined,
      killSignal: isHook ? "SIGKILL" : undefined,
    });
    let terminationTimer;
    let finished = false;
    const forwardSignal = (signal) => {
      child.kill(signal);
      terminationTimer ??= setTimeout(() => child.kill("SIGKILL"), 2000);
      terminationTimer.unref();
    };
    const forwardInterrupt = () => forwardSignal("SIGINT");
    const forwardTermination = () => forwardSignal("SIGTERM");
    process.on("SIGINT", forwardInterrupt);
    process.on("SIGTERM", forwardTermination);
    const finish = (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(terminationTimer);
      process.removeListener("SIGINT", forwardInterrupt);
      process.removeListener("SIGTERM", forwardTermination);
      resolve(code);
    };
    child.on("error", (error) => {
      process.stderr.write(`GitKraken: ${error.message}\n`);
      finish(isHook ? 0 : 1);
    });
    child.on("exit", (code) => finish(isHook ? 0 : (code ?? 1)));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await runGitKraken(process.argv.slice(2));
}
