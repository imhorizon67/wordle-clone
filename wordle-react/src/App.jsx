import { useState, useEffect, useCallback } from "react";
import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import GameOverModal from "./components/GameOverModal.jsx";
import { pickWord } from "./utils/words.js";
import { buildKeyStatuses } from "./utils/evaluate.js";

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

export default function App() {
  // Centralized game state
  const [solutionWord, setSolutionWord] = useState(() => pickWord());
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS"); // IN_PROGRESS | WON | LOST
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);

  const flash = (text) => {
    setMessage(text);
    setShake(true);
    setTimeout(() => setShake(false), 400);
    setTimeout(() => setMessage(""), 1500);
  };

  // Single entry point for both physical and virtual keyboards
  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== "IN_PROGRESS") return;

      if (key === "BACKSPACE") {
        setCurrentGuess((g) => g.slice(0, -1));
      } else if (key === "ENTER") {
        if (currentGuess.length < WORD_LENGTH) {
          flash("Not enough letters");
          return;
        }
        const updated = [...pastGuesses, currentGuess];
        setPastGuesses(updated);
        setCurrentGuess("");
        if (currentGuess === solutionWord) setGameStatus("WON");
        else if (updated.length >= MAX_GUESSES) setGameStatus("LOST");
      } else if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord]
  );

  // Physical keyboard listener; re-bound when handleKey changes, cleaned up on unmount
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.length === 1 ? e.key.toUpperCase() : e.key.toUpperCase();
      if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
        e.preventDefault();
        handleKey(key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleKey]);

  const restart = () => {
    setSolutionWord(pickWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
  };

  const keyStatuses = buildKeyStatuses(pastGuesses, solutionWord);

  return (
    <main className="app">
      <header>
        <h1>Wordle</h1>
        <p className="sub">Guess the five-letter word in six tries.</p>
      </header>
      <div className="toast" aria-live="polite">{message}</div>
      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        gameStatus={gameStatus}
        shake={shake}
      />
      <Keyboard keyStatuses={keyStatuses} onKey={handleKey} disabled={gameStatus !== "IN_PROGRESS"} />
      {gameStatus !== "IN_PROGRESS" && (
        <GameOverModal
          gameStatus={gameStatus}
          solutionWord={solutionWord}
          attempts={pastGuesses.length}
          onRestart={restart}
        />
      )}
    </main>
  );
}
