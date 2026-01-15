import { createInterface } from "readline";
import Database from "../database/Database";
// SQL parser here

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "SQL> ",
});

const db = new Database("main");

console.log("Simple RDBMS REPL");
console.log('Type "exit" to quit\n');

rl.prompt();

rl.on("line", (line) => {
  const input = line.trim();

  if (input.toLowerCase() === "exit") {
    rl.close();
    return;
  }

  if (input) {
    // Parse and execute SQL here
    console.log(`Executing: ${input}`);
  }

  rl.prompt();
}).on("close", () => {
  console.log("\nGoodbye!");
  process.exit(0);
});
