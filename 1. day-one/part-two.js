import fs from 'fs'
import readline from 'readline';


(async () => {
  let position = 50;
  let password = 0;

   const rl = readline.createInterface({
    input: fs.createReadStream("input.txt"),
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    const [direction, ...rest] = line;
    const distance = parseInt(rest.join(""));

    if (direction === 'L') {
      for (let i = 0; i < distance; i++) {
        position--;

        if (position === 0) {
          password++;
        }

        if (position === -1) {
          position = 99;
        }
      }
    }

    if (direction === 'R') {
      for (let i = 0; i < distance; i++) {
        position++;

        if (position === 100) {
          password++;
          position = 0
        }
      }
    }
  }

  console.log(`Position: ${position}, Password: ${password}`);
})();


(async () => {
  let position = 50;
  let password = 0;

  let f = 0;

  const rl = readline.createInterface({
    input: fs.createReadStream("day_1_input.txt"),
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    const [direction_v, ...rest] = line;
    const distance = parseInt(rest.join(""));
    const direction = direction_v === 'L' ? -1 : 1;

    const raw_position = (position + (direction * distance));
    // console.log(`New position: ${raw_position}`)

    if (direction_v === 'R') {
      const clicks = Math.floor(raw_position / 100);
      password += clicks;
    } else if (direction_v === 'L') {
      if (raw_position < 0 && position !== 0) {
        const clicks = Math.floor(Math.abs(raw_position / 100));
        password += clicks + 1;
      }

      let N = raw_position % 100;
      if (N < 0) N += 100;

      if (N === 0) {
        password++;
      }
    }

    let N = raw_position % 100;
    if (N < 0) N += 100;

    position = N;


    console.log(`Position: ${position}, Direction: ${direction_v}${distance}, Password: ${password}`)


    /* 
      do the calculation based on direction
      the R direction just needs the raw position to be divided by 100 and the whole number will give you the number of times it hit 0
      

      hmmm... if the raw position ever slides to < 0 then it means we've hit 0 at least once
      what if we divide by 100 and add 1?

      start = 50
      L49 = 1
    */



    
  }
})();