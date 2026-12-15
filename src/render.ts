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