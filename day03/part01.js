const square = (row, col) => {
  let count = 0;
  for (let i = 1; i < width - col; i++) {
    count +=
      grid?.[row]?.[col+i] === "#" &&
      grid?.[row + i]?.[col] === "#" &&
      grid?.[row + i]?.[col + i] === "#"
        ? 1
        : 0;
  }
  return count;
};
const fs = require("fs");
const grid = fs
  .readFileSync("./day03/input.txt", "utf-8")
  .split("\r\n")
  .map((m) => m.split(""));
let height = grid.length,width = grid[0].length,count = 0;
for (let i = 0; i < height; i++) {
  for (let j = 0; j < width; j++) {
    if (grid[i][j] === "#") {
      count += square(i,j);
    }
  }
}
console.log(count);
