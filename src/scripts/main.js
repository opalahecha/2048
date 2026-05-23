'use strict';

const Game = require('../modules/Game.class');

const game = new Game();
const button = document.querySelector('.game__button');
const cells = [...document.querySelectorAll('.game__cell')];
const score = document.querySelector('.game__score-value');
const startMessage = document.querySelector('.game__message--start');
const winMessage = document.querySelector('.game__message--win');
const loseMessage = document.querySelector('.game__message--lose');
const previousValues = Array(cells.length).fill(0);

function renderBoard() {
  game
    .getState()
    .flat()
    .forEach((value, index) => {
      cells[index].className = 'game__cell';
      cells[index].textContent = '';

      if (value > 0) {
        cells[index].classList.add(`game__cell--${value}`);
        cells[index].textContent = value;

        if (previousValues[index] === 0) {
          cells[index].classList.add('game__cell--new');
        }

        if (previousValues[index] !== 0 && value > previousValues[index]) {
          cells[index].classList.add('game__cell--merged');
        }
      }

      previousValues[index] = value;
    });
}

function renderScore() {
  score.textContent = game.getScore();
}

function renderMessages() {
  const gameStatus = game.getStatus();

  startMessage.classList.toggle('hidden', gameStatus !== 'idle');
  winMessage.classList.toggle('hidden', gameStatus !== 'win');
  loseMessage.classList.toggle('hidden', gameStatus !== 'lose');
}

function renderButton() {
  const isIdle = game.getStatus() === 'idle';

  button.textContent = isIdle ? 'Start' : 'Restart';
  button.classList.toggle('game__button--start', isIdle);
  button.classList.toggle('game__button--restart', !isIdle);
}

function renderGame() {
  renderBoard();
  renderScore();
  renderMessages();
  renderButton();
}

button.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else {
    previousValues.fill(0);
    game.restart();
  }

  renderGame();
});

document.addEventListener('keydown', (keyEvent) => {
  const moves = {
    ArrowLeft: () => game.moveLeft(),
    ArrowRight: () => game.moveRight(),
    ArrowUp: () => game.moveUp(),
    ArrowDown: () => game.moveDown(),
  };

  if (!moves[keyEvent.key]) {
    return;
  }

  keyEvent.preventDefault();

  if (game.getStatus() !== 'playing') {
    return;
  }

  moves[keyEvent.key]();
  renderGame();
});

renderGame();
