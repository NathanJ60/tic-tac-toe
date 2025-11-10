import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  games: defineTable({
    board: v.array(v.union(v.string(), v.null())), // Array of 9 elements: "X", "O", or null
    currentPlayer: v.string(), // "X" or "O"
    winner: v.union(v.string(), v.null()), // "X", "O", "draw", or null
    isGameOver: v.boolean(),
  }),
});
