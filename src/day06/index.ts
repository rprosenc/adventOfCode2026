import run from "aocrunner";

const parseInput = (rawInput: string) => rawInput.split('\n').map(l=>l.trim()).map((l)=>{const [nodeFrom,nodesTo] = l.split('-'); return [nodeFrom, nodesTo.split(',')]});


class Registry {
  nodes:Record<string, Node> = {};
  
  // assume as described: "large, square grid of lights"
  private getCorners() {
    return Object.values(this.nodes).filter(node=>node.isCorner());
  }


  private prepareBorders() {
    const corners = this.getCorners();
    const topLeft = corners[0];
    topLeft.x = 0;
    topLeft.y = 0;
    let node = topLeft;
    node.type = 'top-left-corner';

    // build top edge
    let right:Node|undefined = topLeft.refs[0];
    while (right) {
      node.setRefRight(right);
      right.type = 'top-edge';
      node = right;
      right = node.getUnPositionedRefs().filter(n=>n.isEdge()||n.isCorner()).pop();

      if (node.isCorner()) {
        break;
      }
    }
    node.type = 'top-right-corner';
    const topRight = node;

    node = topLeft;
    let bottom:Node|undefined = topLeft.refs[1];
    while (bottom) {
      node.setRefBottom(bottom);
      bottom.type = 'left-edge';
      node.guessRightRef();
      node = bottom;
      bottom = node.getUnPositionedRefs().filter(n=>n.isEdge()||n.isCorner()).pop();

      if (node.isCorner()) {
        break;
      }
    }
    node.type = 'bottom-left-corner';
    const bottomLeft = node;

    node = bottomLeft;
    right = bottomLeft.getUnPositionedRefs().pop();
    while (right) {
      node.setRefRight(right);
      right.type = 'bottom-edge';
      node = right;
      right = node.getUnPositionedRefs().filter(n=>n.isEdge()||n.isCorner()).pop();

      if (node.isCorner()) {
        break;
      }
    }

    node = topRight;
    bottom = topRight.getUnPositionedRefs().pop();
    while (bottom) {
      node.setRefBottom(bottom);
      bottom.type = 'right-edge';
      node = bottom;
      bottom = node.getUnPositionedRefs().filter(n=>n.isEdge()||n.isCorner()).pop();

      if (node.isCorner()) {
        break;
      }
    }
    node.type = 'bottom-right-corner';
  }

  public findById(id:string) {
    return this.nodes[id];
  }

  public findByCoordinate(x:number, y:number) {
    return Object.values(this.nodes).find(node=>node.x === x && node.y === y);
  }

  public add(id:string, refs:string[]) {
    let node:Node;
    if (Object.keys(this.nodes).includes(id)) {
      node = this.nodes[id];
    } else {
      node = new Node(id);
      this.nodes[id] = node;
    }

    // add refs and back references
    for (const ref of refs) {
      const refNode = this.add(ref, []);
      node.addRef(refNode);
      refNode.addRef(node);
    }

    return node;
  }

  public centerId() {
    const width = Math.max(...this.getCorners().map(c=>c.x!));
    const height = Math.max(...this.getCorners().map(c=>c.y!));

    const center = this.findByCoordinate(width/2, height/2);

    return center?.id;
  }

  public collapse() {
    this.prepareBorders();
    let nodesWithOneOpen = Object.values(this.nodes).filter(node=>node.getUnPositionedRefs().length <= 2);
    let i = 0;
    while (nodesWithOneOpen.length > 0 && i < 1000) {
      nodesWithOneOpen.forEach(n=>n.defineLastRef());
      nodesWithOneOpen = Object.values(this.nodes).filter(node=>node.getUnPositionedRefs().length <= 2);
      i++;
    }
  }

  public print() {
    console.log('PRINT');
    const topLeft = this.getCorners().filter(c=>c.type==='top-left-corner').pop();

    let node = topLeft;
    let bottom:Node|undefined = topLeft?.bottom;
    let i = 0;
    while (node && i< 1000) {
      i++;
      console.log(node?.printRow().join('-'));
      //if (node.bottom)      console.log(node?.row().map(n=>'|').join(' '))
      node = bottom;
      bottom = node?.bottom;
    }
  }
}

type NodeType = 'top-left-corner' | 'top-right-corner' | 'bottom-right-corner' | 'bottom-left-corner' 
                | 'top-edge' | 'right-edge' | 'bottom-edge' | 'left-edge' 
                | 'contained';

class Node {
  public id: string;
  public refs: Node[] = [];
  public type: NodeType = 'contained';

  public top?: Node;
  public right?: Node;
  public bottom?: Node;
  public left?: Node;

  public x?:number;
  public y?:number;

  constructor(id:string) {
    this.id = id;
  }

  public addRef(node:Node) {
    if (!this.refs.includes(node)) {
      this.refs.push(node);
    }
  }

  public isCorner() {
    return this.refs.length === 2;
  }

  public isEdge() {
    return this.refs.length === 3;
  }

  public getUnPositionedRefs() {
    const positioned = [this.top, this.right, this.bottom, this.left].filter(n=>n);
    return this.refs.filter(ref=>positioned.indexOf(ref)<0);
  }


  public setRefRight(ref:Node) {
    if (this.refs.includes(ref)) {
      this.right = ref;
      ref.left = this;
      if (this.x!==undefined && !ref.x) ref.x = this.x+1;
      if (this.y!==undefined && !ref.y) ref.y = this.y;      
    }
  }
  public setRefBottom(ref:Node) {
    if (this.refs.includes(ref)) {
      this.bottom = ref;
      ref.top = this;
      if (this.x!==undefined && !ref.x) ref.x = this.x;
      if (this.y!==undefined && !ref.y) ref.y = this.y+1;
    }
  }


  public guessRightRef() {
    if (this.right) return;
    if (this.type === 'right-edge') return;
    if (this.type === 'top-right-corner') return;
    if (this.type === 'bottom-right-corner') return;

    const remainingRefs = this.getUnPositionedRefs();
    if (remainingRefs.length === 1) {
      if ((this.type === 'contained' && this.left && this.top && this.bottom)
          || (this.type === 'top-edge' && this.left && this.bottom) 
          || (this.type === 'bottom-edge' && this.left && this.top) 
          || (this.type === 'bottom-left-corner' && this.top) 
      ) {
        this.setRefRight(remainingRefs.pop()!);
        return;
      }
    }

    if (this.top?.right?.bottom) {
      this.setRefRight(this.top.right.bottom);
    }
  }

  public guessBottomRef() {
    if (this.bottom) return;
    if (this.type === 'bottom-edge') return;

    const remainingRefs = this.getUnPositionedRefs();
    if (remainingRefs.length === 1) {
      if ((this.type === 'contained' && this.left && this.right && this.top)
          || (this.type === 'top-edge' && this.left && this.right) 
        || (this.type === 'right-edge' && this.left && this.top) 
        || (this.type === 'top-right-corner' && this.left) 
      ) {
        this.setRefBottom(remainingRefs.pop()!);
        return;
      }
    }
    if (this.left?.bottom?.right) {
      this.setRefBottom(this.left.bottom.right);
    }
  }


  public defineLastRef() {
    if (this.isCorner()) return;

    const remainingRefs = this.getUnPositionedRefs();
    if (remainingRefs.length === 1) {
      const remainingNode = remainingRefs.pop();

      if (!this.right && this.type !== 'right-edge') {
        this.setRefRight(remainingNode!);
        return;
      }
      if (!this.bottom && this.type !== 'bottom-edge') {
        this.setRefBottom(remainingNode!);
        return;
      }
    }
    if (remainingRefs.length === 2) {
      this.guessRightRef();
      this.guessBottomRef();
    }
  }

  public printRow():string[] {
    //const id = '[' + this.id.padStart(4, ' ')+']'
    let id = 'x';
    switch (this.type) {
      case 'bottom-edge': id = '↓'; break;
      case 'top-edge': id = '↑'; break;
      case 'left-edge': id = '←'; break;
      case 'right-edge': id = '→'; break;
      case 'contained': id = 'x'; break;
      default: id = 'x';
    }

    id = `${this.y}`;

    if (!this.right) {
      return [id];
    }

    return [id, ...this.right?.printRow()];
  }
}

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const reg = new Registry;

  for (const n of input) {
    reg.add(n[0] as string, n[1] as string[]);
  }

  reg.collapse();
  // console.log(reg.print());

  //algo: 
  //  - start with the four corners
  //  - create the four edges between those (stepping only on edge nodes)
  //  - ??
  //  - profit

  return reg.centerId();
};

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput);
  const reg = new Registry;

  for (const n of input) {
    reg.add(n[0] as string, n[1] as string[]);
  }

  reg.collapse();
  const node1 = reg.findById('1');
  const node2 = reg.findById('2');
  const node3 = reg.findById('3');
  const node4 = reg.findById('2026');

  const known = [node1, node2, node3];
  const v1 = [47,30];
  const v2 = [29,59];
  const v3 = [56,35];


  const d1 = [v1[0] - node1.x!, v1[1] - node1.y!] 
  const d2 = [v2[0] - node2.x!, v2[1] - node2.y!] 
  const d3 = [v3[0] - node3.x!, v3[1] - node3.y!] 

  console.log(known.map(n=>({id:n.id, x:n.x, y:n.y})))
  console.log({d1, d2, d3}); // -> all the same, lucky bastard!



  return [d1[0] + node4.x!, d1[1] + node4.y!].join(',');
};

run({
  part1: {
    tests: [
      {
        input: `7-8
                6-9,8
                1-4,6
                5-7,6,2
                9-2,4
                3-1
                8-3`,
        expected: '6',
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
