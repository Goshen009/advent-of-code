import fs from 'fs'

(() => {
  const data = fs.readFileSync('input.txt', 'utf8');
  const lines = data.split('\n');

  let output_joltage = 0;

  lines.forEach(line => {
    let number_of_digits_left = 12;
    let threshold = (line.length - number_of_digits_left) + 1;

    let index = 0;
    let digits = [];

    while (line.length > number_of_digits_left && number_of_digits_left > 0) {
      digits.push('0');
      
      for (let i = 0; i < threshold; i++) {
        if (line[i] > digits[digits.length -1]) {
          digits[digits.length - 1] = line[i];
          index = i;
        }
      }

      line = line.slice(index + 1);
      number_of_digits_left -= 1;
      threshold = (line.length - number_of_digits_left) + 1;
    }

    for (let i = 0; i < line.length; i++) {
      if (digits.length < 12) {
        digits.push(line[i]);
      }
    }

    let digit = '';
    for (let i = 0; i < digits.length; i++) {
      digit += digits[i];
    }

    digit = parseInt(digit);
    output_joltage += digit;
  });

  console.log(`Output joltage: ${output_joltage}`);
})();