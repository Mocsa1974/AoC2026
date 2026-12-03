const fs = require("fs");
const program = fs
  .readFileSync("./day02/input.txt", "utf-8")
  .trim()
  .split("");
const colors = "roygbv";
let idx = 0,currIdx = 0,pattern = colors;
for (let  ins of program) {
  idx = pattern.indexOf(ins, currIdx+1);
  if (idx === -1) {
    pattern += colors;
    idx = pattern.indexOf(ins, currIdx+1);
  }
  currIdx = idx;
}
console.log(currIdx);
