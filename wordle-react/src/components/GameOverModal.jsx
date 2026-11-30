export default function GameOverModal({ gameStatus, solutionWord, attempts, onRestart }) {
  const won = gameStatus === "WON";
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{won ? "You got it!" : "Out of guesses"}</h2>
        {won ? (
          <p>You found <strong>{solutionWord}</strong> in {attempts} {attempts === 1 ? "try" : "tries"}.</p>
        ) : (
          <p>The word was <strong>{solutionWord}</strong>.</p>
        )}
        <button className="primary" onClick={onRestart}>Play again</button>
      </div>
    </div>
  );
}
