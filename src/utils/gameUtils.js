export const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function calculateWinner(board) {
  for (const combo of winningCombinations) {
    const [a, b, c] = combo
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        line: combo,
      }
    }
  }

  return {
    winner: null,
    line: [],
  }
}

export function isBoardFull(board) {
  return board.every((cell) => cell !== null)
}

export function getEmptyIndices(board) {
  return board
    .map((cell, index) => (cell === null ? index : null))
    .filter((index) => index !== null)
}

export function getRandomMove(board) {
  const emptyIndices = getEmptyIndices(board)
  if (emptyIndices.length === 0) return null
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)]
}