import {
  calculateWinner,
  isBoardFull,
  getRandomMove,
  getEmptyIndices,
} from './gameUtils'

function minimax(board, isMaximizing, aiPlayer, humanPlayer, depth = 0) {
  const { winner } = calculateWinner(board)

  if (winner === aiPlayer) return { score: 10 - depth }
  if (winner === humanPlayer) return { score: depth - 10 }
  if (isBoardFull(board)) return { score: 0 }

  const availableMoves = getEmptyIndices(board)

  if (isMaximizing) {
    let bestScore = -Infinity
    let bestMove = null

    for (const move of availableMoves) {
      const newBoard = [...board]
      newBoard[move] = aiPlayer
      const result = minimax(newBoard, false, aiPlayer, humanPlayer, depth + 1)

      if (result.score > bestScore) {
        bestScore = result.score
        bestMove = move
      }
    }

    return { score: bestScore, index: bestMove }
  }

  let bestScore = Infinity
  let bestMove = null

  for (const move of availableMoves) {
    const newBoard = [...board]
    newBoard[move] = humanPlayer
    const result = minimax(newBoard, true, aiPlayer, humanPlayer, depth + 1)

    if (result.score < bestScore) {
      bestScore = result.score
      bestMove = move
    }
  }

  return { score: bestScore, index: bestMove }
}

function getWinningMove(board, player) {
  const emptyIndices = getEmptyIndices(board)

  for (const move of emptyIndices) {
    const newBoard = [...board]
    newBoard[move] = player
    const { winner } = calculateWinner(newBoard)
    if (winner === player) return move
  }

  return null
}

export function getAIMove(board, difficulty, aiPlayer, humanPlayer) {
  if (difficulty === 'easy') {
    return getRandomMove(board)
  }

  if (difficulty === 'medium') {
    const winningMove = getWinningMove(board, aiPlayer)
    if (winningMove !== null) return winningMove

    const blockingMove = getWinningMove(board, humanPlayer)
    if (blockingMove !== null) return blockingMove

    return Math.random() > 0.45
      ? minimax(board, true, aiPlayer, humanPlayer).index
      : getRandomMove(board)
  }

  return minimax(board, true, aiPlayer, humanPlayer).index
}