'use strict';

const SIZE = 4;
const INITIAL_STATUS = 'idle';
const PLAYING_STATUS = 'playing';
const WIN_STATUS = 'win';
const LOSE_STATUS = 'lose';

class Game {
  constructor(initialState = Game.createEmptyBoard()) {
    this.initialState = Game.cloneBoard(initialState);
    this.state = Game.cloneBoard(initialState);
    this.score = 0;
    this.status = INITIAL_STATUS;
  }

  static createEmptyBoard() {
    return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
  }

  static cloneBoard(board) {
    return board.map((row) => [...row]);
  }

  getState() {
    return this.state;
  }

  getScore() {
    return this.score;
  }

  getStatus() {
    return this.status;
  }

  start() {
    if (this.status !== INITIAL_STATUS) {
      return;
    }

    this.status = PLAYING_STATUS;
    this.addRandomCell();
    this.addRandomCell();
    this.updateStatus();
  }

  restart() {
    this.state = Game.cloneBoard(this.initialState);
    this.score = 0;
    this.status = INITIAL_STATUS;
    this.start();
  }

  moveLeft() {
    this.move((line) => this.mergeLine(line));
  }

  moveRight() {
    this.move((line) => this.mergeLine([...line].reverse()).reverse());
  }

  moveUp() {
    this.move((line) => this.mergeLine(line), true);
  }

  moveDown() {
    this.move((line) => this.mergeLine([...line].reverse()).reverse(), true);
  }

  move(transformLine, useColumns = false) {
    if (this.status !== PLAYING_STATUS) {
      return;
    }

    const nextState = Game.createEmptyBoard();
    let hasChanges = false;

    for (let index = 0; index < SIZE; index++) {
      const line = useColumns
        ? this.state.map((row) => row[index])
        : this.state[index];
      const mergedLine = transformLine(line);

      for (let cell = 0; cell < SIZE; cell++) {
        if (useColumns) {
          nextState[cell][index] = mergedLine[cell];
        } else {
          nextState[index][cell] = mergedLine[cell];
        }

        if (line[cell] !== mergedLine[cell]) {
          hasChanges = true;
        }
      }
    }

    if (!hasChanges) {
      return;
    }

    this.state = nextState;

    if (!this.hasWon()) {
      this.addRandomCell();
    }

    this.updateStatus();
  }

  mergeLine(line) {
    const cells = line.filter(Boolean);
    const result = [];

    for (let index = 0; index < cells.length; index++) {
      if (cells[index] === cells[index + 1]) {
        const mergedValue = cells[index] * 2;

        result.push(mergedValue);
        this.score += mergedValue;
        index++;
      } else {
        result.push(cells[index]);
      }
    }

    while (result.length < SIZE) {
      result.push(0);
    }

    return result;
  }

  addRandomCell() {
    const emptyCells = [];

    this.state.forEach((row, rowPosition) => {
      row.forEach((cell, colPosition) => {
        if (cell === 0) {
          emptyCells.push({
            rowPosition, colPosition,
          });
        }
      });
    });

    if (emptyCells.length === 0) {
      return;
    }

    const { rowPosition: randomRowIndex, colPosition: randomColIndex }
      = emptyCells[Math.floor(Math.random() * emptyCells.length)];

    this.state[randomRowIndex][randomColIndex] = Math.random() < 0.9 ? 2 : 4;
  }

  updateStatus() {
    if (this.hasWon()) {
      this.status = WIN_STATUS;

      return;
    }

    if (!this.canMove()) {
      this.status = LOSE_STATUS;
    }
  }

  hasWon() {
    return this.state.some((row) => row.includes(2048));
  }

  canMove() {
    for (let row = 0; row < SIZE; row++) {
      for (let col = 0; col < SIZE; col++) {
        if (this.state[row][col] === 0) {
          return true;
        }

        if (
          col < SIZE - 1
          && this.state[row][col] === this.state[row][col + 1]
        ) {
          return true;
        }

        if (
          row < SIZE - 1
          && this.state[row][col] === this.state[row + 1][col]
        ) {
          return true;
        }
      }
    }

    return false;
  }
}

module.exports = Game;
