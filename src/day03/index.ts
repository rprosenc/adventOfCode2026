import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(line=>line.split(''));

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const cache = new Map<string,number[]>();
  const points:number[][] = [];
  
  input.forEach((line,x)=>line.forEach((el,y)=>{if (el==='#') {
    cache.set(`${x}_${y}`, [x,y]);
    points.push([x,y]);
  } }));

  // console.log({cache, points});

  let squares = 0;
  for(let i=0; i<points.length; i++) {    
    for(let j=i+1; j<points.length; j++) {
      /*
          a.b
          . .
          d.c
       */
      const a = points[i];
      const b = points[j];

      const l = b[1] - a[1]; // length of square side
      if (l===0) continue;
      if (b[0]>a[0]) break;
      const c = `${a[0]+l}_${b[1]}`;
      const d = `${a[0]+l}_${a[1]}`;

      // console.log({
      //   i,j, s:{a,b,c,d}
      // })
      
      if (cache.has(c) && cache.has(d)) {
        // console.log('hit!');
        squares+=1;
      }
    }
  }


  return squares;
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);

  const cache = new Map<string,number[]>();
  const points:number[][] = [];
  
  input.forEach((line,x)=>line.forEach((el,y)=>{if (el==='#') {
    cache.set(`${x}_${y}`, [x,y]);
    points.push([x,y]);
  } }));

  // console.log({cache, points});

  let squares:string[][] = [];
  for(let i=0; i<points.length && i+4<=points.length; i++) {    
    for(let j=i+1; j<points.length; j++) {
      /*
            a
          A...B
          .   .
         d.   .b
          .   .
          D...C
            c
       */

/*

#..#..#
.......
.......
#..#..#
.......
.......
#..#..#

*/

      const A = points[i];
      const B = points[j];
      const a = [B[0]-A[0], B[1]-A[1]];
      const b = [a[1], -a[0]];
      const c = [-a[0], -a[1]];
      const d = [-b[0], -b[1]];

      const C = [B[0]+b[0], B[1]+b[1]];
      const D = [A[0]-d[0], A[1]-d[1]];

      const A_ = `${A[0]}_${A[1]}`;
      const B_ = `${B[0]}_${B[1]}`;
      const C_ = `${C[0]}_${C[1]}`;
      const D_ = `${D[0]}_${D[1]}`;

      if (cache.has(C_) && cache.has(D_)) {
        const square = [A_,B_,C_,D_].sort();
        // squares will have duplicate entries -> dedup later
        squares.push(square);
      }
    }
  }

  // console.log(squares);
  const dedupSquares = new Set(squares.map(s=>s.join('|')));

  return dedupSquares.size;
};

run({
  part1: {
    tests: [
      {
        input: `#...#
.....
.....
.....
#...#`,
        expected: 1
      },
      {
        input: `.#..#
.....
.....
.#..#
.....`,
        expected: 1
      },
      {
        input: `.....
.....
.##..
.##..
.....`,
        expected: 1
      },
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: 1
      },
      {
        input: `#..#
.##.
.##.
#..#`,
        expected: 2
      },
      {
        input: `#...#
.....
..#.#
.....
#.#.#`,
        expected: 2
      },
      {
        input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
        expected: 2
      },
      {
        input: `.##..
.##.#
.....
#.##.
..##.`,
        expected: 2
      },
      {
        input: `#.#.#
.....
#.#.#
.....
#.#.#`,
        expected: 5
      },
      {
        input: `#####
#####
#####
#####
#####`,
        expected: 30
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `#...#
.....
.....
.....
#...#`,
        expected: 1,
      },
      {
        input: `.#...
....#
.....
#....
...#.`,
        expected: 1,
      },
      {
        input: `..#..
.....
#...#
.....
..#..`,
        expected: 1,
      },
      {
        input: `....#..
.......
#......
.......
......#
.......
..#....`,
        expected: 1,
      },
      {
        input: `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
        expected: 6,
      },
      {
        input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
        expected: 6,
      },
      {
        input: `#.###
.##.#
##.##
.#.#.
.##.#`,
        expected: 5,
      },
      {
        input: `#######
#######
#######
#######
#######
#######
#######`,
        expected: 196,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
});
