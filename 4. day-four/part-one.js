import fs from 'fs'

(() => {
  const data = fs.readFileSync('input.txt', 'utf8');
  const lines = data.split('\n');

  let rolls_of_paper = 0;

  for (let row = 0; row < lines.length; row++) {
    for (let column = 0; column < lines[row].length; column++) {
      if (lines[row][column] === '.') {
        continue;
      }

      let count = 0;

      // check the adjacent positions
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
      }
    }
  }

  console.log(`Rolls of paper: ${rolls_of_paper}`);
})();