import { spawn } from "child_process";

console.log("\x1b[35m%s\x1b[0m", "=================================================");
console.log("\x1b[36m%s\x1b[0m", "✈  AI-Driven Smart Travel Guide — Starting Servers");
console.log("\x1b[35m%s\x1b[0m", "=================================================");
console.log("\x1b[32m%s\x1b[0m", "▶ 1. Starting Python FastAPI ML Service (Port 8000)...");
console.log("\x1b[34m%s\x1b[0m", "▶ 2. Starting Next.js Web Portal (Port 3000)...");
console.log("-------------------------------------------------\n");

// 1. Launch Python FastAPI Service
const pythonProcess = spawn("python", ["budget-service/main.py"], {
  stdio: "inherit",
  shell: true,
});

pythonProcess.on("error", (err) => {
  console.error("\x1b[31m%s\x1b[0m", `[FastAPI Error]: ${err.message}`);
});

// 2. Launch Next.js dev server
const nextProcess = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
  shell: true,
});

nextProcess.on("error", (err) => {
  console.error("\x1b[31m%s\x1b[0m", `[Next.js Error]: ${err.message}`);
});

// Graceful cleanup on Ctrl+C
const shutdown = () => {
  console.log("\n\x1b[33m%s\x1b[0m", "🛑 Stopping all services...");
  try {
    if (process.platform === "win32") {
      if (pythonProcess.pid) spawn("taskkill", ["/pid", pythonProcess.pid.toString(), "/f", "/t"]);
      if (nextProcess.pid) spawn("taskkill", ["/pid", nextProcess.pid.toString(), "/f", "/t"]);
    } else {
      pythonProcess.kill();
      nextProcess.kill();
    }
  } catch (e) {
    // Ignore errors during exit
  }
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
