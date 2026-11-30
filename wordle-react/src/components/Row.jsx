import Tile from "./Tile.jsx";

export default function Row({ guess = "", statuses = [] }) {
  const letters = guess.padEnd(5, " ").split("");
  return (
    <div className="row">
      {letters.map((ch, i) => (
        <Tile key={i} index={i} letter={ch.trim()} status={statuses[i] || ""} />
      ))}
    </div>
  );
}
