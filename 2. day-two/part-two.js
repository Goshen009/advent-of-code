/*
  let's see

  123123123

  middle = 9/2 = 4.5 = 5

  break the string into the middle (an array sha) => 12312, 3123
  check if the first value is equal to the rest

  then reduce the middle by 1 = 4
  break => 1231, 231, 23
  check if the first value is equal to the rest

  then reduce the middle by 1 = 3
  break => 123, 123, 123
  check if the first value is equal to the rest ✅
*/

import fs from 'fs'

(async () => {
  const data = fs.readFileSync('input.txt', 'utf8');
  const ranges = data.trim().split(",").map(d => {
    const [start, end] = d.split('-');
    return [parseInt(start), parseInt(end)];
  });

  let sum = 0;

  // const value = '123123123';
  // let middle = Math.ceil(value.length / 2);

  // while (middle > 0) {
  //   const chunk = [];
  //   for (let i = 0; i < value.length; i += middle) {
  //     chunk.push(value.slice(i, i + middle));
  //   }

  //   let same = true;

  //   for (let i = 0; i < chunk.length; i++) {
  //     if (chunk[0] !== chunk[i]) {
  //       same = false;
  //       break;
  //     }
  //   }

  //   if (same === true) {
      // console.log(`Same found at: ${chunk}`);
  //     break;
  //   }

  //   middle--;
  // }

  ranges.forEach(([start, end]) => {
    for (let i = start; i <= end; i++) {
      const value = i.toString();
      let middle = Math.ceil(value.length / 2);

      while (middle > 0) {
        const chunks = [];
        for (let i = 0; i < value.length; i += middle) {
          chunks.push(value.slice(i, i + middle));
        }

        // must have 2+ repeats
        if (chunks.length < 2) {
          middle--;
          continue;
        }

        let same = true;

        for (let i = 0; i < chunks.length; i++) {
          if (chunks[0] !== chunks[i]) {
            same = false;
            break;
          }
        }

        if (same === true) {
          sum += i;
          break;
        }

        middle--;
      }
    }
  })

  console.log(sum);
})();