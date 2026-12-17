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

function coordinatesToString(x: number, y: number): string {
    return(`${x},${y}`)
}

function getCellCoordinates(cell: string): [number, number] {
    let coordinates: [number, number] = cell.split(",").map(Number) as [number, number];
    return coordinates;
}

function getNeighbors(x: number, y: number): [number, number, boolean][] {
    let neighbors: Cell[] = [];
    for(let i: number = -1; i <= 1; i++) {
        for(let j: number = -1; j <= 1; j++) {
            if(i == 0 && j == 0) {
                continue;
            }
            neighbors.push([x + i, y + j, isAlive(x + i, y + j)]);
        }
    }
    return neighbors;
}

function updatePopulation(): void {
    population = aliveCells.size;
}

function getAliveNeighbors(neighbors: Cell[]): Cell[] {
    let aliveNeighbors: Cell[] = [];
    neighbors.forEach((neighbor) => {
        if(neighbor[2] == true) {
            aliveNeighbors.push(neighbor);
        }
    })
    return aliveNeighbors;
}

function getDeadNeighbors(neighbors: Cell[]): Cell[] {
    let deadNeighbors: Cell[] = [];
    neighbors.forEach((neighbor) => {
        if(neighbor[2] == false) {
            deadNeighbors.push(neighbor);
        }
    })
    return deadNeighbors;
}

export function addRandomCells(numCells: number, width: number, height: number): Set<string> {
    for(let i: number = 0; i < numCells; i++) {
        let x: number = Math.floor(Math.random() * width);
        let y: number = Math.floor(Math.random() * height);
        aliveCells.add(coordinatesToString(x, y));
    }
    updatePopulation();
    return aliveCells;
}

export function simulateGeneration(): [number, number, Set<string>] {
    let nextAliveCells = new Set<string>();
    aliveCells.forEach((cell) => {
        const [x, y] = getCellCoordinates(cell);
        const neighbors = getNeighbors(x, y);
        const aliveNeighbors = getAliveNeighbors(neighbors);
        const deadNeighbors = getDeadNeighbors(neighbors);
        deadNeighbors.forEach((deadNeighbor) => {
            const [dx, dy] = deadNeighbor;
            const deadNeighborNeighbors = getNeighbors(dx, dy);
            const aliveDeadNeighborNeighbors = getAliveNeighbors(deadNeighborNeighbors);
            if(aliveDeadNeighborNeighbors.length === 3) {
                console.log(`Cell born at (${dx}, ${dy})`);
                nextAliveCells.add(coordinatesToString(dx, dy));
            }
        });
        if(aliveNeighbors.length === 2 || aliveNeighbors.length === 3) {
            console.log(`Cell survives at (${x}, ${y})`);
            nextAliveCells.add(cell);
        }
    });
    generation++;
    updatePopulation();
    aliveCells = nextAliveCells;
    return [generation, population, nextAliveCells];
}

// dev note: this is quite possibly the worst I've ever named constants and variables in my life, but if it works, don't touch it.

export function resetGame(): [number, number, Set<string>] {
    generation = 0;
    population = 0;
    aliveCells.clear();
    return [generation, population, aliveCells];
}
