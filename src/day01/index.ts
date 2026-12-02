import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(s=>Number(s));

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counter = {};
  input.forEach(i => {
    const key = `${i}`;
    const val = i;
    if (counter[key]) {
      counter[key]++
    } else {
      counter[key] = 1;
    }
  })

  const sortableCounter = Object.keys(counter).map(key=>{
    return {key, value:counter[key]}
  })

  const sortedCounter = sortableCounter.sort((a,b) => b.value - a.value).map(c => Number(c.key));

  return sortedCounter[0] * sortedCounter[1] * sortedCounter[2] ;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const counter = {};
  input.forEach(i => {
    const key = `${i}`;
    const val = i;
    if (counter[key]) {
      counter[key]++
    } else {
      counter[key] = 1;
    }
  })

  const sortableCounter = Object.keys(counter).map(key=>{
    return {key, value:counter[key]}
  })

  const sortedCounter = sortableCounter.sort((a,b) => b.value - a.value).map(c => Number(c.key));

  return sortedCounter.pop() * sortedCounter.pop() * sortedCounter.pop() ;
};

run({
  part1: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
        expected: 186276,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
        expected: 193050,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
