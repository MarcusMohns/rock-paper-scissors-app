import { v4 as uuidv4 } from "uuid";
import type { UserType } from "../../../types";

export type InitialGameStateType = {
  id: string;
  status: "waiting" | "in-progress" | "completed";
  players: {
    player1: null | UserType;
    player2: null | UserType;
  };
  moves: {
    player1: null | "rock" | "paper" | "scissors";
    player2: null | "rock" | "paper" | "scissors";
  };
  round: Array<{
    player1Choice: null | "rock" | "paper" | "scissors";
    player2Choice: null | "rock" | "paper" | "scissors";
    roundWinner: null | "player1" | "player2" | "draw";
  }>;
  combatLog: Array<{
    player1Choice: null | "rock" | "paper" | "scissors";
    player2Choice: null | "rock" | "paper" | "scissors";
    roundWinner: null | "player1" | "player2" | "draw";
  }>;
  winner: null | "player1" | "player2" | "draw";
  error: null | string;
};

export const initialGameState = (rounds: number): InitialGameStateType => {
  return {
    id: uuidv4(),
    status: "waiting", // 'waiting', 'in-progress', 'completed'
    players: {
      player1: null,
      player2: null,
    },
    moves: {
      player1: null,
      player2: null,
    },
    round: Array.from({ length: rounds }, () => ({
      player1Choice: null,
      player2Choice: null,
      roundWinner: null, // 'player1', 'player2', 'draw'
    })),
    combatLog: [],
    winner: null,
    error: null,
  };
};
export default initialGameState;
