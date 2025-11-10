import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get the current game state
export const getGame = query({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.gameId);
  },
});

// Create a new game
export const createGame = mutation({
  args: {},
  handler: async (ctx) => {
    const gameId = await ctx.db.insert("games", {
      board: Array(9).fill(null),
      currentPlayer: "X",
      winner: null,
      isGameOver: false,
    });
    return gameId;
  },
});

// Make a move
export const makeMove = mutation({
  args: {
    gameId: v.id("games"),
    position: v.number(),
  },
  handler: async (ctx, args) => {
    const game = await ctx.db.get(args.gameId);
    if (!game) throw new Error("Game not found");
    if (game.isGameOver) throw new Error("Game is over");
    if (game.board[args.position] !== null) throw new Error("Position already taken");

    const newBoard = [...game.board];
    newBoard[args.position] = game.currentPlayer;

    const winner = checkWinner(newBoard);
    const isGameOver = winner !== null || newBoard.every((cell) => cell !== null);

    await ctx.db.patch(args.gameId, {
      board: newBoard,
      currentPlayer: game.currentPlayer === "X" ? "O" : "X",
      winner: winner,
      isGameOver: isGameOver,
    });
  },
});

// Reset the game
export const resetGame = mutation({
  args: { gameId: v.id("games") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.gameId, {
      board: Array(9).fill(null),
      currentPlayer: "X",
      winner: null,
      isGameOver: false,
    });
  },
});

// Check winner logic
function checkWinner(board: (string | null)[]): string | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  if (board.every((cell) => cell !== null)) {
    return "draw";
  }

  return null;
}
