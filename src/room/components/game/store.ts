import type { GameType } from "../../../types";

export const initialGameState = (rounds: number): GameType => {
  return {
    name: "",
    players: {
      player1: null,
      player2: null,
    },
    winner: null,
    status: "waiting",
    rounds: Array.from({ length: rounds }, () => ({
      player1Choice: null,
      player2Choice: null,
      winner: null, // 'player1', 'player2', 'draw'
    })),
    combatLog: [],
  };
};
export default initialGameState;
