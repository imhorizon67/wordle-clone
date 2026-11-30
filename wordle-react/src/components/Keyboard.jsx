const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export default function Keyboard({ keyStatuses, onKey, disabled }) {
  const press = (k) => !disabled && onKey(k);
  return (
    <div className="keyboard">
      {ROWS.map((row, i) => (
        <div className="kb-row" key={row}>
          {i === 2 && (
            <button className="key wide" onClick={() => press("ENTER")}>Enter</button>
          )}
          {row.split("").map((ch) => (
            <button key={ch} className={`key ${keyStatuses[ch] || ""}`} onClick={() => press(ch)}>
              {ch}
            </button>
          ))}
          {i === 2 && (
            <button className="key wide" onClick={() => press("BACKSPACE")} aria-label="Backspace">⌫</button>
          )}
        </div>
      ))}
    </div>
  );
}
