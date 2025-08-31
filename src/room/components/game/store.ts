import type { UserType } from "../../../types";

export type GameType = {
  name: string;
  players: {
    player1: UserType | null;
    player2: UserType | null;
  };
  state: {
    winner: "player1" | "player2" | "draw" | null;
    status: "waiting" | "playing" | "finished";
    rounds: RoundType[];
    combatLog: [];
  };
};

export type RoundType = {
  player1Choice: "rock" | "paper" | "scissors" | null;
  player2Choice: "rock" | "paper" | "scissors" | null;
  winner: "player1" | "player2" | "draw" | null;
};

export const initialGameState = (rounds: number): GameType => {
  return {
    name: "",
    players: {
      player1: null,
      player2: null,
    },
    state: {
      winner: null,
      status: "waiting",
      rounds: Array.from({ length: rounds }, () => ({
        player1Choice: null,
        player2Choice: null,
        winner: null, // 'player1', 'player2', 'draw'
      })),
      combatLog: [],
    },
  };
};
export default initialGameState;
