import { renderGrid } from "./render.js";

async function initCanvas(): Promise<void> {
    const response = await fetch("./config.json");

    if (!response.ok) {
        throw new Error("Failed to load config");
    }

    const config = await response.json();

    const canvas = document.getElementById("game");

    if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error("Canvas not found");
    }

    canvas.width = config.width;
    canvas.height = config.height;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        throw new Error("Failed to get 2D context");
    }

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    renderGrid(ctx, canvas.width, canvas.height, config.cellSize);
}

initCanvas().catch(console.error);