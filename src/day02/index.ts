import run from "aocrunner";

const MAX_STEPS = 1_000;

const parseInput = (rawInput: string) => rawInput.split('');

const pattern = 'roygbvroygbv'.split('')


const walk = (program:string[]) => {
  let steps:number = 0;
  let currentDestination: string;
  let prevDestination: string | undefined;
  prevDestination = undefined;

  while (program.length) {
    currentDestination = program.shift()!; // can shift, while loop enters only if length > 0
    const startPos = prevDestination === undefined ? 0 : pattern.indexOf(prevDestination) ;
    const targetPos = pattern.indexOf(currentDestination, startPos+1);
    const path = targetPos - startPos;
    // console.log({prevDestination, currentDestination, startPos, targetPos, path});

    steps += path;
    prevDestination = currentDestination;  
  }


  return steps;

}

const part1 = (rawInput: string) => {
  let input:string[] = parseInput(rawInput);

  return walk(input);
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);


  // roygbv -> r -> v -> b -> g -> y -> o
  const newOrder:string[] = 'rvbgyo'.split('');
  const newProgram:string[] = [];
  newOrder.forEach((p)=>{
    const newDirections = input.filter((c=>c===p));
    newProgram.push(...newDirections);
  })


  return walk(newProgram);
};

run({
  part1: {
    tests: [
      {
        input: `obbvb`,
        expected: 10,
      },
      {
        input: `roygbv`,
        expected: 11,
      },
      {
        input: `vbgyor`,
        expected: 30,
      },
      {
        input: `vvvvvv`,
        expected: 35,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `rybryb`, // -> rrbbyy
        expected: 32,
      },
      {
        input: `vrvbvg`,
        expected: 33,
      },
      {
        input: `groovyyoyo`,
        expected: 55,
      },
      {
        input: `roygbvroygbvroygbv`,
        expected: 103,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
