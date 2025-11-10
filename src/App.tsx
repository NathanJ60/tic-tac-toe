import { useEffect, useState } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../convex/_generated/api'
import type { Id } from '../convex/_generated/dataModel'
import './App.css'

function App() {
  const [gameId, setGameId] = useState<Id<"games"> | null>(null)
  const game = useQuery(api.game.getGame, gameId ? { gameId } : "skip")
  const createGame = useMutation(api.game.createGame)
  const makeMove = useMutation(api.game.makeMove)
  const resetGame = useMutation(api.game.resetGame)

  useEffect(() => {
    const initGame = async () => {
      // Vérifier si un gameId existe dans l'URL
      const params = new URLSearchParams(window.location.search)
      const urlGameId = params.get('gameId') as Id<"games"> | null

      if (urlGameId) {
        // Utiliser le gameId de l'URL (onglet 2+)
        setGameId(urlGameId)
      } else {
        // Créer une nouvelle partie et mettre l'ID dans l'URL (onglet 1)
        const id = await createGame()
        setGameId(id)
        window.history.pushState({}, '', `?gameId=${id}`)
      }
    }

    if (!gameId) {
      initGame()
    }
  }, [gameId, createGame])

  const handleCellClick = async (position: number) => {
    if (!gameId || !game) return
    try {
      await makeMove({ gameId, position })
    } catch (error) {
      console.error('Move error:', error)
    }
  }

  const handleReset = async () => {
    if (!gameId) return
    await resetGame({ gameId })
  }

  if (!game) {
    return <div className="loading">Loading game...</div>
  }

  return (
    <div className="game-container">
      <h1>Tic Tac Toe - Temps Réel</h1>

      <div className="game-info">
        {game.isGameOver ? (
          <div className="game-status">
            {game.winner === 'draw' ? (
              <p className="draw">Match nul!</p>
            ) : (
              <p className="winner">Le joueur {game.winner} a gagné!</p>
            )}
          </div>
        ) : (
          <p className="current-player">Tour du joueur: <strong>{game.currentPlayer}</strong></p>
        )}
      </div>

      <div className="board">
        {game.board.map((cell, index) => (
          <button
            key={index}
            className={`cell ${cell ? 'filled' : ''} ${cell === 'X' ? 'x' : ''} ${cell === 'O' ? 'o' : ''}`}
            onClick={() => handleCellClick(index)}
            disabled={cell !== null || game.isGameOver}
          >
            {cell}
          </button>
        ))}
      </div>

      <button className="reset-button" onClick={handleReset}>
        Nouvelle partie
      </button>

      <div className="instructions">
        <p>Pour jouer à deux en temps réel :</p>
        <p><strong>Copiez l'URL de cette page et ouvrez-la dans un autre onglet !</strong></p>
        <p className="url-hint">{window.location.href}</p>
      </div>
    </div>
  )
}

export default App
