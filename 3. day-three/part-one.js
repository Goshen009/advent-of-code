import fs from 'fs'

(() => {
  const data = fs.readFileSync('input.txt', 'utf8');
  const lines = data.split('\n');

  let output_joltage = 0;

  lines.forEach(line => {
    let first_digit = 0;
    let index = 0;

    for (let i = 0; i < line.length; i++) {
      if (line[i] > first_digit) {
        first_digit = line[i];
        index = i;
      }
    }

    let second_digit = 0;

    if (index === line.length - 1) {
      second_digit = first_digit;
      first_digit = 0;

      for (let i = 0; i < line.length - 1; i++) {
        if (line[i] > first_digit) {
          first_digit = line[i];
        }
      }
    } else {
      for (let i = index + 1; i < line.length; i++) {
        if (line[i] > second_digit) {
          second_digit = line[i];
        }
      }
    }

    const digit = parseInt(first_digit + second_digit);
    output_joltage += digit;
  });

  console.log(`Output joltage: ${output_joltage}`);
})();