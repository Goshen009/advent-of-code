import fs from 'fs'
import readline from 'readline';

let position = 50;
let count = 0;

const rl = readline.createInterface({
  input: fs.createReadStream("input.txt"),
  crlfDelay: Infinity
});

const change_position = (direction, distance) => {
  let S = 0;

  if (direction === 'L') {
    S = position - distance;
  } else if (direction === "R") {
    S = position + distance;
  }

  let N = S % 100;

  if (N < 0){ 
    N += 100;
  }

  position = N;
}

let i = 0;

for await (const line of rl) {
  const [direction, ...rest] = line;
  const distance = parseInt(rest.join(""));

  change_position(direction, distance);

  if (position === 0) {
    count++;
  }

  console.log(`Position: ${position}, Count: ${count}`)
}