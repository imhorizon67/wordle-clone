# Wordle Clone (React + Vite)

Run locally:

    npm install
    npm run dev

Structure: `src/App.jsx` holds state (solutionWord, currentGuess, pastGuesses, gameStatus);
`src/components/` has GameBoard, Row, Tile, Keyboard, GameOverModal; `src/utils/evaluate.js`
contains the green/yellow/gray evaluation logic.
