# 2048 Game

A responsive browser version of the 2048 puzzle game, created with HTML, Sass, and JavaScript.

## Project Description

The 2048 Game is a single-page web application where players combine matching numbered tiles to reach the 2048 tile. The game includes score tracking, start and restart controls, win and lose messages, and keyboard-based movement.

The project focuses on clear game logic, responsive layout, smooth tile animations, and a simple user-friendly interface for desktop and mobile screens.

[Game 2048](https://opalahecha.github.io/2048/)

## Technical Requirements

To run this project, you will need:

- Node.js 22.18.0 or newer: A JavaScript runtime used to run the project tooling.
- NPM 11.13.0 or newer: The Node.js package manager used for installing dependencies and running scripts.
- Git: A version control system used to clone and manage the project.

## Installation and Setup

To install the project and run it locally, follow these steps:

Clone the repository:

```bash
git clone https://github.com/opalahecha/2048.git
```

Navigate to the project directory:

```bash
cd 2048
```

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm start
```

Build the project for production:

```bash
npm run build
```

## Usage

After starting the project, it will be available in the browser at the local development URL shown in the terminal, usually `http://localhost:8080`.

Press the Start button to begin the game. Use the arrow keys to move tiles across the board. Matching tiles merge into a tile with a higher value, and the goal is to reach 2048. The game can be restarted at any time with the Restart button.

## Features

- Responsive layout for desktop and mobile screens.
- 4x4 game board.
- Start and restart game controls.
- Keyboard controls using arrow keys.
- Random tile generation after valid moves.
- Tile merging logic for all four directions.
- Score tracking.
- Win message after reaching 2048.
- Lose message when no valid moves remain.
- Smooth tile appearance and merge animations.

## Technologies Used

This project was built using the following technologies:

- HTML5: For creating semantic page markup.
- CSS3: For styling the page and creating responsive layouts.
- Sass: A CSS preprocessor used for variables, nesting, and modular styles.
- JavaScript: For game logic, rendering, score updates, and user interaction.
- BEM methodology: For writing structured and maintainable class names.
- Parcel: A web application bundler used by the project tooling.
- Node.js: For running the development environment.
- NPM: For managing project dependencies and scripts.
- Git: For version control.
- GitHub: For repository hosting and deployment through GitHub Pages.

## Contribution Guidelines

If you wish to contribute to this project, please follow these guidelines:

- Fork the repository on GitHub.
- Clone your fork to your local machine.
- Create a separate branch for your feature or fix.
- Make your changes and test them locally.
- Submit a pull request with a clear description of your changes.

## License

This project is licensed under the GPL-3.0 License. See the LICENSE file for details.
