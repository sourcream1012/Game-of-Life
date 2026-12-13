type Cell = [
    x: number,
    y: number,
    alive: boolean
];

let aliveCells =  new Set<string>();
let generation: number = 0;
let population: number = 0;

function isAlive(x: number, y: number): boolean {
    return aliveCells.has(`${x},${y}`);
}

function getNeighbors(x: number, y: number): [number, number, boolean][] {
    let neighbors: Cell[] = [];
    for(let i: number = -1; i <= 1; i++) {
        for(let j: number = -1; j <= 1; j++) {
            if(i == 0 && j == 0) {
                continue;
            }
            neighbors.push([i, j, isAlive(i, j)]);
        }
    }
    return neighbors;
}