const { spawn } = require("child_process");

const command = process.platform === "win32" ? "craco.cmd" : "craco";
const child = spawn(command, ["start"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: {
    ...process.env,
    CHOKIDAR_USEPOLLING: "true",
    WATCHPACK_POLLING: "true",
  },
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code || 0);
  }
});
