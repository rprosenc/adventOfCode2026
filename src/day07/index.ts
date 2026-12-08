import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(line=>line.trim());

const D = 10_000;
const F = 0.07;
const RES = F*10000;

class Node {
  id: string;
  isAwayFrom?: string;
  isAwayByX?: number;
  isAwayByY?: number;
  
  isBetweenFirst?: string;
  isBetweenSecond?: string;

  x: number = 0;
  y: number = 0;

  isResolved = false;


  constructor(line:string) {
    const definition = line.split(' ');
    this.id = definition[0];
  
    if (definition[2] === 'at') {
      const [atX, atY] = definition[3].split(',').map(n=>Number(n));
      this.x = atX;
      this.y = atY;
      this.isResolved = true;

    } else if (definition[2] === 'between') {
      const b1 = definition[3]
      const b2 = definition[5]
      this.isBetweenFirst = b1;
      this.isBetweenSecond = b2;

    } else if (definition[3] === 'from') {
      const [byX, byY] =  definition[2].split(',').map(n=>Number(n));
      this.isAwayByX = byX;
      this.isAwayByY = byY;
      this.isAwayFrom = definition[4];

    }
  }

  public xs() {
    return Math.floor(F*(this.x-D));
  }

  public ys() {
    return Math.floor(F*(this.y-D));
  }
}


const resolve = (input:string[]) => {
  const resolved:Record<string, Node> = {};
  const unresolved:Record<string, Node> = {};

  input.forEach((line) => {
    const node = new Node(line);
    if (node.isResolved) {
      resolved[node.id!] = node; 
    } else {
      unresolved[node.id!] = node; 
    }
  })

  let i = 0;
  while (Object.keys(unresolved).length && i < 1000) {
    i++;
    Object.values(unresolved).forEach((n)=>{
      if (n.isAwayFrom && resolved[n.isAwayFrom]) {
        n.x = resolved[n.isAwayFrom].x! + n.isAwayByX!;
        n.y = resolved[n.isAwayFrom].y! + n.isAwayByY!;
        n.isResolved = true;
        resolved[n.id] = n;
        delete unresolved[n.id];
      }
      if (n.isBetweenFirst && n.isBetweenSecond && resolved[n.isBetweenFirst] && resolved[n.isBetweenSecond]) {
        const between1 = resolved[n.isBetweenFirst];
        const between2 = resolved[n.isBetweenSecond];
        n.x = between1.x! + (between2.x! - between1.x!)/2;
        n.y = between1.y! + (between2.y! - between1.y!)/2;
        n.isResolved = true;
        resolved[n.id] = n;
        delete unresolved[n.id];
      }
    })

    if (resolved['SHOVEL']) break;
  }


  return resolved;
}

const print = (nodes:Node[]) => {
  const index:Record<string,Node> = {};
  nodes.forEach(n=>{index[`${n.xs()}/${n.ys()}`] = n;});

  const buffer:boolean[][] = [];

  for(let y=0; y<=RES; y++) {
    const line = [];
    for(let x=0; x<=RES; x++) {
      const key = `${x}/${y}`;
      if (index[key]) {
        line.push(true);
      } else {
        line.push(false);
      }
    }
    buffer.push(line);
  }

  const scaledBuffer:string[] = [];
  for(let y=0; y<buffer.length-1; y+=2) {
    const line = [];
    for(let x=0; x<buffer[y].length-1; x+=2) {
      const chars = [
        ' ', // 0
         '▘', //  1
         '▝', //  2
         '▀', //  3
         '▖', //  4
         '▌', // ...
         '▞',
         '▛',
         '▗',
         '▚',
         '▌',
         '▜',
         '▄',
         '▙',
        '▟',
        '█'
      ]
      const charKey = (buffer[y][x]?1:0) + (buffer[y][x+1]?2:0) + (buffer[y+1][x]?4:0) + (buffer[y+1][x+1]?8:0); // less 1 for 1 based count
      line.push(chars[charKey]);
      //console.log(x,y)
    }
    scaledBuffer.push(line.join(''));
  }
  console.log(scaledBuffer.join('|\n'));
}


const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const resolved = resolve(input);

  return `${resolved['SHOVEL'].x},${resolved['SHOVEL'].y}`;

};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const resolved = resolve(input);


  // print the shite.
  const coordinates = Object.values(resolved).map(n=>[n.x, n.y]) as number[][];
  const minX = Math.min(...coordinates.map(c=>c[0]))
  const maxX = Math.max(...coordinates.map(c=>c[0]))
  const minY = Math.min(...coordinates.map(c=>c[1]))
  const maxY = Math.max(...coordinates.map(c=>c[1]))

  console.log({minX, maxX, minY, maxY, length: Object.keys(resolved).length});

  print(Object.values(resolved));
  return;
};

run({
  part1: {
    tests: [
      {
        input: `A is at 10606,13707
                B is +17,-161 from A
                C is -91,+60 from D
                E is at 10379,13888
                G is +0,-0 from H
                SHOVEL is between F and C
                F is at 9960,13817
                D is between E and B`,
        expected: "10185,13797",
      },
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
  onlyTests: false,
});
