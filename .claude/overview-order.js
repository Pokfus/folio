// One rule for the overview writer, the deck audits and CI. A name keeps its meaning when sides move.
"use strict";

function overviewOrderError({ sides, winner }) {
  if (!Array.isArray(sides) || sides.length !== 2) return "needs exactly two sides";
  const [a, b] = sides;
  if (!a?.name || !b?.name || a.name === b.name) return "needs two distinct side names";
  if (winner === null || winner === a.name) return null;
  if (winner === b.name) return "winner " + winner + " must be first (blue, left)";
  return "winner must name one side exactly, or be null if there is no clear winner";
}

module.exports = { overviewOrderError };
