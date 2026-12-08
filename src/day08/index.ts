import run from "aocrunner";

const SEC = 100_000_000_000_000; // 10^14 (!)
// in order to get to that size i guess i = 10^8 iterations, producing a chiffre length of 
// (((10^8)^2)/2) + ((10^8)/2) = (10^16)/2 + 5*10^7 = 5*10^15 + 5*10^7 = 5_000_000_050_000_000 

const parseInput = (rawInput: string) => {
  const lines = rawInput.split('\n').map(line=>line.trim());
  const seed = lines[0].split(' ')[1];
  const start = Number(lines[1].split(': ')[1]);
  const length = Number(lines[2].split(': ')[1]);

  return {seed, start, length}
};


const extend = (seed:string, size:number) => {
  let chiffre:string[] = seed.split('');
  let i = 0;
  while(i<100000 && chiffre.length < size) {
    for (let j = i*2; j>=i; j--) {
      chiffre.push(chiffre[j]);
    }
    // console.log({i, chiffre: chiffre.join('')})
    i++;
  }

  return chiffre;
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  console.log(input);
  const chiffre = extend(input.seed, input.start+input.length)

  console.log(chiffre.join(''));
  return chiffre.slice(input.start-1, input.start+input.length-1).join('');
};

const part2 = (rawInput: string) => {
  return;
  const input = parseInput(rawInput);
  const start = input.start + SEC;
  const chiffre = extend(input.seed, start+input.length)

  return chiffre.slice(start-1, start+input.length-1);
};

run({
  part1: {
    tests: [
      {
        input: `Seed: abcde
                Password start: 60
                Password length: 8`,
        expected: "dceacbed",
      },
      {
        input: `Seed: 12345678
                Password start: 1591
                Password length: 8`,
        expected: "dceacbed",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `Seed: abcde
                Password start: 60
                Password length: 8`,
        expected: "edebcaac",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
