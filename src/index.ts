import { clearGrid ,renderGrid, renderCells } from "./render.js";
import { simulateGeneration, addRandomCells, resetGame } from "./simulation.js";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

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

    const pauseButton = document.getElementById("pause-button") as HTMLButtonElement | null;
    const resetButton = document.getElementById("reset-button") as HTMLButtonElement | null;
    const randomButton = document.getElementById("random-button") as HTMLButtonElement | null;

    let simulating = false;

    if(pauseButton) {
        pauseButton.addEventListener("click", () => {
            simulating = !simulating;
        });
    }
    
    if(resetButton) {
        resetButton.addEventListener("click", () => {
            resetGame();
            simulating = false;
            clearGrid(ctx, config.width, config.height);
            renderGrid(ctx, config.width, config.height, config.cellSize);
            renderCells(ctx, aliveCells, config.cellSize);
        });
    }
    
    if(randomButton) {
        randomButton.addEventListener("click", () => {
            aliveCells = addRandomCells(1000, config.width / config.cellSize, config.height / config.cellSize);
            clearGrid(ctx, config.width, config.height);
            renderGrid(ctx, config.width, config.height, config.cellSize);
            renderCells(ctx, aliveCells, config.cellSize);
        });
    }

    await initCanvas().catch((error) => {
        console.error("Error initializing canvas:", error);
    });

    let aliveCells: Set<string> = addRandomCells(1000, config.width / config.cellSize, config.height / config.cellSize);
    renderCells(ctx, aliveCells, config.cellSize);

    while(true) {
        await sleep(75);

        if(!simulating) {
            continue;
        }

        const [generation, population, newAliveCells] = simulateGeneration();
        aliveCells = newAliveCells;
        clearGrid(ctx, config.width, config.height);
        renderGrid(ctx, config.width, config.height, config.cellSize);
        renderCells(ctx, aliveCells, config.cellSize);
        console.log(`Generation: ${generation}, Population: ${population}`);
    }
}

main();