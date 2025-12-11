// for part 2, when we encounter something that can be removed
// simply change what is there to x and keep track of how many was removed (already doing this)
// then run a loop to do it again and again until no more is left

// ouu, a danger of changing the position immediately is that it messes up the other calculations
// store a list of the positions at whihc the rolls of paper were found and then use that to change after

import fs from 'fs'

(() => {
  const data = fs.readFileSync('input.txt', 'utf8');
  let lines = data.split('\n').map(d => [...d]);

  let rolls_of_paper = 0;

  const func = (grid) => {
    let rolls_of_paper = 0;
    let roll_of_paper_positions = [];

    for (let row = 0; row < grid.length; row++) {
      for (let column = 0; column < grid[row].length; column++) {
        if (grid[row][column] !== '@') continue;

        let count = 0;
        for (let y = -1; y <= 1; y++) {
          for (let x = -1; x <= 1; x++) {
            const is_at_origin = x === 0 && y === 0;
            if (!is_at_origin) {
              const y_pos = row + y;
              const x_pos = column + x;

              const is_row = (y_pos) >= 0 && (y_pos) < lines.length;
              const is_column = (x_pos) >= 0 && (x_pos) < lines[row].length;

              if (is_row && is_column) {
                const data_at_pos = lines[y_pos][x_pos];
                if (data_at_pos === '@') {
                  count++;
                }
              }
            }
          }
        }

        if (count < 4) {
          rolls_of_paper++;
          roll_of_paper_positions.push([row, column])
        }
      }
    }

    return [rolls_of_paper, roll_of_paper_positions];
  }

  while (true) {
    const [rp, rpp] = func(lines);

    if (rp === 0) break;

    rolls_of_paper += rp;
    rpp.forEach(([r, c]) => lines[r][c] = 'x');
  }
  
  console.log(`Rolls of paper: ${rolls_of_paper}`);
})();