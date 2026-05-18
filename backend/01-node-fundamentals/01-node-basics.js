/**
 * NODE.JS RUNTIME FUNDAMENTALS
 */

const os = require("os");
const path = require("path");
const fs = require("fs");

console.log("======= OS INFO =======");

console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU Cores:", os.cpus().length);

console.log("\n======= PATH =======");

const filePath = "/home/user/backend/server.js";

console.log("Directory:", path.dirname(filePath));
console.log("File Name:", path.basename(filePath));
console.log("Extension:", path.extname(filePath));

console.log("\n======= FILE SYSTEM =======");

fs.writeFileSync("test-output.txt", "Hello from Node.js!");

const syncData = fs.readFileSync("test-output.txt", "utf8");

console.log("Sync Read:", syncData);

fs.readFile("test-output.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Error:", err);
    return;
  }

  console.log("Async Read:", data);
});

console.log("This prints BEFORE async read");