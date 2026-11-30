/**
 * Evaluate a guess against the solution using classic Wordle rules.
 * Returns an array of 5 statuses: "correct" | "present" | "absent".
 * Two passes handle repeated letters correctly:
 *   1) mark greens and count the solution letters left over
 *   2) mark yellows only while unmatched copies of that letter remain
 */
export function evaluateGuess(guess, solution) {
  const result = Array(guess.length).fill("absent");
  const remaining = {};

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "correct") continue;
    if (remaining[guess[i]] > 0) {
      result[i] = "present";
      remaining[guess[i]]--;
    }
  }
  return result;
}

const RANK = { absent: 1, present: 2, correct: 3 };

/** Build a letter -> best status map for the on-screen keyboard. */
export function buildKeyStatuses(pastGuesses, solution) {
  const map = {};
  for (const guess of pastGuesses) {
    evaluateGuess(guess, solution).forEach((status, i) => {
      const letter = guess[i];
      if (!map[letter] || RANK[status] > RANK[map[letter]]) map[letter] = status;
    });
  }
  return map;
}
