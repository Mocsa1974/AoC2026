const rearrange = (program) => {
  let newProgram = "",idx = -1,l = program.length;
  while (newProgram.length !== l) {
    for (let i in distances[newProgram?.[0] ?? 'r']) {
      const [key,value] = Object.entries(distances[newProgram?.[0] ?? 'r'])[i]
      idx = program.indexOf(Object.keys(value)[0]);
      if (idx !== -1) {
        newProgram += program[idx];
        program = program.replace(program[idx],"");
        break;
      }
    }
  }
  return newProgram;
};
const fs = require("fs");
let program = fs
  .readFileSync("./day02/input.txt", "utf-8")
  .trim()
  .split("");
const distances = {
  r: [{ r: 6 }, { v: 5 }, { b: 4 }, { g: 3 }, { y: 2 }, { o: 1 }],
  o: [{ o: 6 }, { r: 5 }, { v: 4 }, { b: 3 }, { g: 2 }, { y: 1 }],
  y: [{ y: 6 }, { o: 5 }, { r: 4 }, { v: 3 }, { b: 2 }, { g: 1 }],
  b: [{ b: 6 }, { y: 5 }, { o: 4 }, { r: 3 }, { v: 2 }, { b: 1 }],
  g: [{ g: 6 }, { b: 5 }, { y: 4 }, { o: 3 }, { r: 2 }, { v: 1 }],
  v: [{ v: 6 }, { b: 5 }, { g: 4 }, { y: 3 }, { o: 2 }, { r: 1 }],
};
program = rearrange(program.join(''));
const colors = "roygbv";
let idx = 0,
  currIdx = 0,
  pattern = colors;
for (let ins of program) {
  idx = pattern.indexOf(ins, currIdx + 1);
  if (idx === -1) {
    pattern += colors;
    idx = pattern.indexOf(ins, currIdx + 1);
  }
  currIdx = idx;
}
console.log(currIdx);
