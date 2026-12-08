import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split(' ').map(b=>b.replace('[','').replace(']',''));

const calculate = (presses:string) => {
  let result = 0;
  presses.split(' ').forEach((button:string) => {
    if (button === 'bksp') {
      if (result > 10) {
        result = Math.floor(result/10);
      } else {
        result = 0;
      }
      // return;
    } 
    else if (button === 'oct') {
      result = Number(result.toString(8));
    }
    else if (button[0] === '*') {
      result *= Number(button.slice(1));
    }
    else if (button[0] === '/') {
      result = Math.floor(result / Number(button.slice(1)));
    }
    else if (button.indexOf('>')>0) {
      const [a,b] = button.split('->');
      const resultAsString = String(result);
      result = Number(resultAsString.replaceAll(a,b));
      // return;
    } else {
      result = Number(`${result}` + button);
    }

    if (isNaN(result)) {
      console.log('NaN: ', button)
    }
  })

  return result;
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  // console.log(input);
  const presses = [];
  presses.push('')
  for (let i = 0; i<input.length; i++) {
    presses.push(input[i]);
    for (let j = 0; j<input.length; j++) {
      presses.push(`${input[i]} ${input[j]}`);
      for (let k = 0; k<input.length; k++) {
        presses.push(`${input[i]} ${input[j]} ${input[k]}`);
      }
    }
  }

  const results:Set<number> = new Set();
  presses.forEach((buttons)=>{
    results.add(calculate(buttons));
  })
  const resultsArr = Array.from(results);
  resultsArr.sort((a,b)=>a-b)


  return resultsArr.reduce((p,c)=>p+c, 0);
};



const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const results:Set<number> = new Set();

  // prepare recursive processing
  const traverse = (buttons: string) => {
    if (buttons.split(' ').length >= 9) return;

    const result = calculate(buttons);
    if (result < 10_000) {
      results.add(result);
      for(let i=0; i<input.length; i++) {
        // add next button
        traverse(buttons + ' ' + input[i]);
      }
    }
  }

  // kick off
  for(let i=0; i<input.length; i++) {
    // add next button
    traverse(input[i]);
  }


  const resultsArr = Array.from(results);
  return resultsArr.reduce((p,c)=>p+c, 0);
};

run({
  part1: {
    tests: [
      {
        input: `[9] [*9] [/2] [1->9] [oct] [bksp]`,
        expected: 4268,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `[9] [*9] [/2] [1->9] [oct] [bksp]`,
        expected: 35332647,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
