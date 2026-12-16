import { renderGrid } from "./render.js";

async function getConfig(): Promise<{ width: number; height: number; cellSize: number }> {
    const response = await fetch("./config.json");
    if (!response.ok) {
        throw new Error(`Failed to fetch config: ${response.statusText}`);
    }
    const config = await response.json();
    return config;
}

function getContext(): CanvasRenderingContext2D {
    const canvas = document.getElementById("game");
    
    if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error("Canvas not found");
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        throw new Error("Failed to get 2D context");
    }
    return ctx;
}

async function initCanvas(): Promise<void> {
    const config = await getConfig();

    const canvas = document.getElementById("game");

    if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error("Canvas not found");
    }

    canvas.width = config.width;
    canvas.height = config.height;

    const ctx = getContext();

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    renderGrid(ctx, canvas.width, canvas.height, config.cellSize);
}

async function main(): Promise<void> {
    const config = await getConfig();
    const ctx = getContext();

    initCanvas().catch((error) => {
        console.error("Error initializing canvas:", error);
    });
}

main();