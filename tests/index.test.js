const {
  getNextCellState,
  computeNextGeneration,
  runSimulation,
} = require("../index.js");

describe("Game of Life Core Logic", () => {
  describe("getNextCellState", () => {
    it("should kill a live cell with fewer than two live neighbors (underpopulation)", () => {
      const board = [
        [".", ".", "."],
        [".", "x", "."],
        [".", ".", "x"],
      ];
      expect(getNextCellState(board, 1, 1)).toBe(".");
    });

    it("should keep a live cell alive with two live neighbors (survival)", () => {
      const board = [
        [".", "x", "."],
        [".", "x", "."],
        [".", "x", "."],
      ];
      expect(getNextCellState(board, 1, 1)).toBe("x");
    });

    it("should keep a live cell alive with three live neighbors (survival)", () => {
      const board = [
        ["x", "x", "."],
        ["x", "x", "."],
        [".", ".", "."],
      ];
      expect(getNextCellState(board, 1, 1)).toBe("x");
    });

    it("should kill a live cell with more than three live neighbors (overpopulation)", () => {
      const board = [
        ["x", "x", "x"],
        ["x", "x", "."],
        [".", ".", "."],
      ];
      expect(getNextCellState(board, 1, 1)).toBe(".");
    });

    it("should revive a dead cell with exactly three live neighbors (birth)", () => {
      const board = [
        ["x", "x", "."],
        ["x", ".", "."],
        [".", ".", "."],
      ];
      expect(getNextCellState(board, 1, 1)).toBe("x");
    });

    it("should keep a dead cell dead with two live neighbors", () => {
      const board = [
        [".", "x", "."],
        [".", ".", "."],
        [".", "x", "."],
      ];
      expect(getNextCellState(board, 1, 1)).toBe(".");
    });

    it("should keep a dead cell dead with four live neighbors", () => {
      const board = [
        ["x", ".", "x"],
        [".", ".", "."],
        ["x", ".", "x"],
      ];
      expect(getNextCellState(board, 1, 1)).toBe(".");
    });

    it("should correctly count neighbors for a corner cell (board wrap-around)", () => {
      const board = [
        [".", ".", "x"],
        [".", ".", "."],
        ["x", ".", "x"],
      ];
      expect(getNextCellState(board, 0, 0)).toBe("x");
    });

    it("should correctly handle wrap-around for the right edge", () => {
      const board = [
        ["x", ".", "."],
        ["x", ".", "."],
        ["x", ".", "."],
      ];
      expect(getNextCellState(board, 1, 2)).toBe("x");
    });
  });

  describe("computeNextGeneration", () => {
    it('should correctly compute the next state for a "blinker" oscillator', () => {
      const initialBoard = [
        [".", ".", ".", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", ".", ".", "."],
      ];
      const expectedBoard = [
        [".", ".", ".", ".", "."],
        [".", ".", ".", ".", "."],
        [".", "x", "x", "x", "."],
        [".", ".", ".", ".", "."],
        [".", ".", ".", ".", "."],
      ];
      expect(computeNextGeneration(initialBoard)).toEqual(expectedBoard);
    });

    it('should leave a stable figure ("block") unchanged', () => {
      const board = [
        [".", ".", ".", "."],
        [".", "x", "x", "."],
        [".", "x", "x", "."],
        [".", ".", ".", "."],
      ];
      expect(computeNextGeneration(board)).toEqual(board);
    });

    it('should correctly move a "glider" by one position', () => {
      const initialBoard = [
        [".", "x", ".", ".", "."],
        [".", ".", "x", ".", "."],
        ["x", "x", "x", ".", "."],
        [".", ".", ".", ".", "."],
        [".", ".", ".", ".", "."],
      ];
      const expectedBoard = [
        [".", ".", ".", ".", "."],
        ["x", ".", "x", ".", "."],
        [".", "x", "x", ".", "."],
        [".", "x", ".", ".", "."],
        [".", ".", ".", ".", "."],
      ];
      expect(computeNextGeneration(initialBoard)).toEqual(expectedBoard);
    });

    it("should leave an empty board empty", () => {
      const board = [
        [".", ".", "."],
        [".", ".", "."],
        [".", ".", "."],
      ];
      expect(computeNextGeneration(board)).toEqual(board);
    });
  });

  describe("runSimulation", () => {
    it('should return the correct state after 2 generations for the "blinker"', () => {
      const initialBoard = [
        [".", ".", ".", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", ".", ".", "."],
      ];
      expect(runSimulation(initialBoard, 2)).toEqual(initialBoard);
    });

    it('should leave a stable figure ("block") unchanged', () => {
      const initialBoard = [
        [".", ".", ".", "."],
        [".", "x", "x", "."],
        [".", "x", "x", "."],
        [".", ".", ".", "."],
      ];
      expect(runSimulation(initialBoard, 5)).toEqual(initialBoard);
    });

    it("should completely clear a board with a single live cell in 1 generation", () => {
      const initialBoard = [
        [".", ".", "."],
        [".", "x", "."],
        [".", ".", "."],
      ];
      const expectedBoard = [
        [".", ".", "."],
        [".", ".", "."],
        [".", ".", "."],
      ];
      expect(runSimulation(initialBoard, 1)).toEqual(expectedBoard);
    });

    it('should correctly move a "glider" after 4 generations', () => {
      const initialBoard = [
        [".", "x", ".", ".", "."],
        [".", ".", "x", ".", "."],
        ["x", "x", "x", ".", "."],
        [".", ".", ".", ".", "."],
        [".", ".", ".", ".", "."],
      ];
      const expectedBoard = [
        [".", ".", ".", ".", "."],
        [".", ".", "x", ".", "."],
        [".", ".", ".", "x", "."],
        [".", "x", "x", "x", "."],
        [".", ".", ".", ".", "."],
      ];
      expect(runSimulation(initialBoard, 4)).toEqual(expectedBoard);
    });

    it('should correctly handle the "toad" oscillator (period 2)', () => {
      const initialBoard = [
        [".", ".", ".", ".", ".", "."],
        [".", ".", ".", ".", ".", "."],
        [".", ".", "x", "x", "x", "."],
        [".", "x", "x", "x", ".", "."],
        [".", ".", ".", ".", ".", "."],
        [".", ".", ".", ".", ".", "."],
      ];
      expect(runSimulation(initialBoard, 2)).toEqual(initialBoard);
    });
  });
});
