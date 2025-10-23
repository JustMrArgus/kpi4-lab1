const fs = require("fs");

let generations, width, height, initialBoard;

try {
  const inputFile = fs.readFileSync("input.txt", "utf8");
  const lines = inputFile.trim().split("\n");

  generations = parseInt(lines[0], 10);
  [width, height] = lines[1].split(" ").map(Number);
  initialBoard = lines.slice(2).map((line) => line.trim().split(""));
} catch (error) {
  if (process.env.NODE_ENV !== "test") {
    console.error("Error reading 'input.txt':", error.message);
    process.exit(1);
  }
}

const getNextCellState = (board, x, y) => {
  const height = board.length;
  const width = board[0].length;

  let liveNeighbors = 0;
  const currentCellState = board[y][x];

  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) continue;

      const neighborX = (x + j + width) % width;
      const neighborY = (y + i + height) % height;

      if (board[neighborY][neighborX] === "x") {
        liveNeighbors++;
      }
    }
  }

  if (currentCellState === "x") {
    return liveNeighbors < 2 || liveNeighbors > 3 ? "." : "x";
  } else {
    return liveNeighbors === 3 ? "x" : ".";
  }
};

const computeNextGeneration = (currentBoard) => {
  const height = currentBoard.length;
  const width = currentBoard[0].length;

  const nextBoard = Array.from({ length: height }, () =>
    Array(width).fill(".")
  );

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      nextBoard[y][x] = getNextCellState(currentBoard, x, y);
    }
  }

  return nextBoard;
};

const runSimulation = (board, gens) => {
  let currentBoard = board;
  for (let i = 0; i < gens; i++) {
    currentBoard = computeNextGeneration(currentBoard);
  }
  return currentBoard;
};

if (require.main === module) {
  if (initialBoard && generations && width && height) {
    const finalBoard = runSimulation(initialBoard, generations);
    const outputContent = finalBoard.map((row) => row.join("")).join("\n");

    try {
      fs.writeFileSync("output.txt", outputContent, "utf8");
      console.log("Simulation is over. Result was saved in 'output.txt'.");
    } catch (error) {
      console.error("Error writing 'output.txt':", error.message);
    }
  }
}

module.exports = {
  getNextCellState,
  computeNextGeneration,
  runSimulation,
};
