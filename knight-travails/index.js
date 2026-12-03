// > knightMoves([3,3],[4,3])
// => You made it in 3 moves!  Here's your path:
//   [3,3]
//   [4,5]
//   [2,4]
//   [4,3]

//my understanding of knightmoves
// given a start point on a 7x7 board, find the shortest num of steps from a start point to an end point given the
// restricted movement of a knight which is 2 movements on the main axis and 1 on the parallel axis for each, given north/south and west/east axis.

//considerations
//1) they want us to use bfs or dfs however dfs does not always guarantee the shortest path and will make us have to sort through the available paths to find the shortest

//2) while bfs will always guarantee the shortest path as it looks closest to it and expands layer by layer ensuring once we hit our target, the path it took to get there
//will always be the shortest

// so we go with BFS

// we will BFS to iteriate through from our start until we find our target

//for each iteriation of bfs we will have to find our neighbors, we should use a helper to help determine the list of available neighbors
  //considerations: 
   //the neighbor must be within the range of our 7x7 board
   //not visit previously visited vertex's
   
//back to main implementation

// our knightsmove function should take the starting point and target point
// since we are using bfs, we need a queue so for each node we hit, we can enqueue its children

// To Add after rough draft of bfs is done:
  // we need to avoid bfs'ing to nodes where we have visited
  // we also need a variable to track our path to our shortest node.


//==== psuedo code ===== 

/*
getNeighborHelper (x, y, visited) {
  const move = arr of the 8 ways x,y can move
  possibleMovements = move.forEach(([dx,dy])=> {
    x+dx, y+dy
  });

  const res = possibleMovements.filter((move)=> {
    return (if move is inbounds and has not been visited);
  });

  return res;
}

knightmoves(start, end) {
  queue = [start];
  visited = new Set(start); // set is prob the best idea here since it retrieves values in o(1) time, since visited is something we have to check often.
  const path = new map(start);  //we use a hashmapmap to represent a adjacency list, with key being a vertex/node and values being what it is connected to 

  //general logic for bfs

  while (queue.len > 0) {
    currentItem = queue.shift();
    if (currentItem === target) {
      // backtrace and get all the parents of the target node until null is hit

      return backtrace;
    }

    possibleNeighbors = getNeighberHelper(currentItem);
    possibleNeighors.foreach((neighbor)=> {
      if(not visited) {
        queue.add(neighbor);  
        path.set(neighor, currentItem) //set the neighboring nodes to point to where we came from.
        visited.add(neighbor)
      }

    })


  }

  return -1; //when target isnt found
}

*/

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
  const path = new Map();
  path.set(`${start[0]},${start[1]}`, null);
  const visited = new Set();
  visited.add(`${start[0]},${start[1]}`);
  const queue = [start];

  while (queue.length > 0) {
    const item = queue.shift();

    if (item[0] === target[0] && item[1] === target[1]) {
      let res = [];
      let curr = `${item[0]},${item[1]}`;

      while (curr !== null && curr !== undefined) {
        res.push(curr);
        curr = path.get(curr);
      }
      return res;
    }

    const neighbors = getPossibleNeighbors(item[0], item[1], visited);
    for (const neigh of neighbors) {
      const key = `${neigh[0]},${neigh[1]}`;

      if (!visited.has(key)) {
        visited.add(key);
        queue.push(neigh);
        path.set(`${neigh[0]},${neigh[1]}`, `${item[0]},${item[1]}`);
      }
    }
  }

  console.log(path.values());
  return -1;
}

// console.log(knightMoves([3, 3], [4, 3]));
console.log(knightMoves([0, 0], [7, 7]));
module.exports = { knightMoves };
