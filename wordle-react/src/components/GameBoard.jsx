import Row from "./Row.jsx";
import { evaluateGuess } from "../utils/evaluate.js";

export default function GameBoard({ pastGuesses, currentGuess, solutionWord, gameStatus, shake }) {
  const rows = [];
  for (let r = 0; r < 6; r++) {
    if (r < pastGuesses.length) {
      rows.push(<Row key={r} guess={pastGuesses[r]} statuses={evaluateGuess(pastGuesses[r], solutionWord)} />);
    } else if (r === pastGuesses.length && gameStatus === "IN_PROGRESS") {
      rows.push(
        <div key={r} className={shake ? "shake" : ""}>
          <Row guess={currentGuess} />
        </div>
      );
    } else {
      rows.push(<Row key={r} />);
    }
  }
  return <div className="board">{rows}</div>;
}
