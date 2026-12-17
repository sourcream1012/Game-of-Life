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
    aliveCells.forEach((aliveCell) => {
        let coordinates: [number, number] = getCellCoordinates(aliveCell);
        let neighbors: Cell[] = getNeighbors(coordinates[0], coordinates[1]);
        let aliveNeighbors: Cell[] = getAliveNeighbors(neighbors);
        let deadNeighbors: Cell[] = getDeadNeighbors(neighbors);
        // 1. Any live cell with fewer than two live neighbours dies, as if by underpopulation.
        // 2. Any live cell with two or three live neighbours lives on to the next generation.
        // 3. Any live cell with more than three live neighbours dies, as if by overpopulation.
        if(aliveNeighbors.length < 2 || aliveNeighbors.length > 3) {
            aliveCells.delete(aliveCell);
        }
        // 4. Any dead cell with exactly three live neighbours becomes a live cell, as if by reproduction.
        deadNeighbors.forEach((deadCell) => {
            let deadCellNeighbors: Cell[] = getNeighbors(deadCell[0], deadCell[1]);
            if(deadCellNeighbors.length == 3) {
                deadCell[2] = true;
                aliveCells.add(coordinatesToString(deadCell[0], deadCell[1]));
            }
        })
    })
    generation++;
    updatePopulation();
    return [generation, population, aliveCells];
}

export function resetGame(): [number, number, Set<string>] {
    generation = 0;
    population = 0;
    aliveCells.clear();
    return [generation, population, aliveCells];
}
