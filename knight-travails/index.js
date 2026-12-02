// > knightMoves([3,3],[4,3])
// => You made it in 3 moves!  Here's your path:
//   [3,3]
//   [4,5]
//   [2,4]
//   [4,3]

function getPossibleNeighbors(x, y, visited) {
  const moves = [
    [1, 2],
    [-1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, 1],
    [-2, -1],
  ];

  const map = moves.map(([dx, dy]) => [x + dx, y + dy]);

  const possibleMoves = map.filter(([_x, _y]) => {
    return (
      _x >= 0 && _x <= 7 && _y >= 0 && _y <= 7 && !visited.has(`${_x},${_y}`)
    ); 
  });

  return possibleMoves;
}

// =================

function knightMoves(start, target) {
  const queue = [start];
  const visited = new Set();
  visited.add(`${start[0]},${start[1]}`);

  while (queue.length > 0) {
    const item = queue.shift();
    if (item[0] === target[0] && item[1] === target[1]) {
      return true;
    }

    const neighbors = getPossibleNeighbors(item[0], item[1], visited);

    for (const neigh of neighbors) {
      const key = `${neigh[0]},${neigh[1]}`;

      if (!visited.has(key)) {
        visited.add(key);
        queue.push(neigh);
      }
    }
  }
  return false;
}

console.log(knightMoves([3, 3], [2, 5]));
module.exports = { knightMoves };
