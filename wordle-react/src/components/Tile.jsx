export default function Tile({ letter = "", status = "", index = 0 }) {
  const classes = ["tile"];
  if (status) classes.push(status, "flip");
  else if (letter) classes.push("filled");

  return (
    <div className={classes.join(" ")} style={{ animationDelay: `${index * 250}ms` }}>
      {letter}
    </div>
  );
}
