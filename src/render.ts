const element = document.getElementById("game");

if (!(element instanceof HTMLCanvasElement)) {
    throw new Error("Canvas not found");
}

const canvas: HTMLCanvasElement = element;

const context = canvas.getContext("2d");

if (!context) {
    throw new Error("Failed to get 2D context");
}

const ctx: CanvasRenderingContext2D = context;

export function renderGrid(): void {
    
}