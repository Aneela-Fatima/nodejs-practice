// const fs = require("fs");
// console.log("1. Starting the write operation....");
// fs.writeFile(
//   "secret.txt",
//   "The secret ingredient to backend mastery is consistency",
//   (err) => {
//     if (err) {
//       return console.log("An error occured: ", err);
//     }
//     console.log("3. File has been writtten Successfully !");
//   },
// );
// console.log("2. Code keeps running down here...");

// fs.readFile("secret.txt", "utf8", (err, data) => {
//   if (err) {
//     return console.error(err);
//   }
//   console.log("File content inside:");
//   console.log(data);
// });


// const math = require('./mathUtils');
// console.log("Adding 5 + 3:", math.add(5, 3));
// console.log("Subtracting 10 - 4:", math.subtract(10, 4));


// import { add, subtract } from './mathUtils.js';

// console.log("ESM Adding 5 + 3:", add(5, 3));
// console.log("ESM Subtracting 10 - 4:", subtract(10, 4));


import path from 'path';
import { fileURLToPath } from 'url';

// In ES Modules, __dirname (the directory name of the current file) is not available by default.
// We reconstruct it dynamically using these two lines:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("Current Directory Name (__dirname):", __dirname);

// Join paths safely (this works on Windows, Linux, and Mac!)
const targetPath = path.join(__dirname, 'subfolder', 'secret.txt');
console.log("Dynamically Resolved Path:", targetPath);

import os from 'os';

console.log("\n=== SYSTEM INFO ===");
console.log("Operating System Platform:", os.platform());
console.log("CPU Architecture:", os.arch());
console.log("Total RAM (Memory):", (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2) + " GB");
console.log("Free RAM (Memory):", (os.freemem() / (1024 * 1024 * 1024)).toFixed(2) + " GB");

console.log("CPU Cores:", os.cpus().length);