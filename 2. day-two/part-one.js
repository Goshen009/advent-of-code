// split the numbers in two (as a string perhaps)
// check if the two sides are the same.

import fs from 'fs'

(async () => {
  const data = fs.readFileSync('input.txt', 'utf8');
  const ranges = data.trim().split(",").map(d => {
    const [start, end] = d.split('-');
    return [parseInt(start), parseInt(end)];
  });

  let sum = 0;

  ranges.forEach(([start, end]) => {
    for (let i = start; i <= end; i++) {
      const value = i.toString();
      if (value.length % 2 === 0) { // if the number of digits is even
        const middle = value.length / 2;
        const first = value.slice(0, middle);
        const second = value.slice(middle);

        if (first === second) {
          sum += i;
        }
      }
    }
  })

  console.log(sum);
})();