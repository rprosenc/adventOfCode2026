import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(l=>trimUnknowns(l.trim()));


const costsPerFullCode = (code:string) => {
   const codeArr = code.split('');

    let seq = [];
    let shortestLength = codeArr.length;
    let shortestSeq = code;
    for(let i = 0; i < code.length; i++) {
      seq.push(code[i]);
      if (seq.length >= shortestLength) {
        continue; // already found something shorter
      }
      seqLoop: for (let j = i+1; j < code.length; j+=seq.length) {
        for (let k=0; j+k<code.length; k++) {
            console.log({
              code,
              seq: seq.join(''),
              shortestSeq,
              i,j,k,
              a:codeArr[j+k],
              b:seq[k%seq.length]
            })
          if(codeArr[j+k] != seq[k%seq.length]) {
            // console.log('break!')
            break seqLoop;
          } 
        }
        if (seq.length < shortestLength) {
          shortestLength = seq.length;
          shortestSeq = seq.join('');
          console.log({newSeq: seq.join('')})
        }
      }
    }
    // console.log({shortestSeq});

    return shortestLength;
}

const tryCode:(code:string, shortestLength:number) =>{code:string; codeLegit:Boolean; length:number} = (code, shortestLength) => {
  if (code.indexOf('?') < 0) {
    // console.log({code});
    const currentLength = costsPerFullCode(code);
    return {code, codeLegit:currentLength<=shortestLength, length:currentLength};
  }
  const knownColors = (new Set(code.split('')));
  knownColors.delete('?');

  for (let color of knownColors) {
    const res = tryCode(code.replace('?', color), shortestLength);
    if (res.codeLegit) {
      return res;
    }
  }

  return {code, codeLegit: false, length:code.length};
}

const trimUnknowns = (code:string) => {
  const codeArr = code.split('');
  while(codeArr[0] === '?') {
    codeArr.shift();
  }
  while(codeArr[codeArr.length-1] === '?') {
    codeArr.pop();
  }

  return codeArr.join('');
}

// colors: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v).
const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  console.log({input})
  let totalCosts = 0;
  input.forEach((code)=>{
    const fullCode = tryCode(code, code.length);
    // console.log({code, fullCode})

    
    totalCosts += fullCode.length;
  })

  return totalCosts;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  return;
};

run({
  part1: {
    tests: [
      // {
      //   input: `rgbrgbrgbr`,
      //   expected: 3,
      // },
      // {
      //   input: `rrv`,
      //   expected: 3,
      // },
      // {
      //   input: `?rv`,
      //   expected: 2,
      // },
      {
        input: `o??v???y`,
        expected: 5,
      },
      // {
      //   input: `??bg?v??`,
      //   expected: 4,
      // },
      // {
      //   input: `??b?????`,
      //   expected: 1,
      // },
      // {
      //   input: `???`,
      //   expected: 1,
      // },
      // {
      //   input: `rgbrgbrgbr
      //           ?rv
      //           o??v???y
      //           ??bg?v??
      //           ??b?????
      //           ???`,
      //   expected: 16,
      // },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      // {
      //   input: ``,
      //   expected: "",
      // },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
});
