export function clearGrid(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, width, height);
}

export function renderGrid(ctx: CanvasRenderingContext2D, width: number, height: number, cellSize: number): void {
    ctx.strokeStyle = "grey";
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let x = 0; x <= width; x += cellSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
    }

    for (let y = 0; y <= height; y += cellSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
    }

    ctx.stroke();
}

export function renderCells(ctx: CanvasRenderingContext2D, aliveCells: Set<string>, cellSize: number): void {
    ctx.fillStyle = "white";
    aliveCells.forEach((cell) => {
        const [x, y] = cell.split(",").map(Number);
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    });
}