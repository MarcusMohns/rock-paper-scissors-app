import type { GameType, GameStateType } from "../../../types";

// Initial States
export const initialGame = (rounds: number): GameType => {
  return {
    name: "",
    players: {
      player1: null,
      player2: null,
    },
    totalRounds: rounds,
    state: {
      winner: null,
      status: "waiting",
      currRound: 0,
      history: [],
      rounds: Array.from({ length: rounds }, () => ({
        player1Choice: "none",
        player2Choice: "none",
        winner: null, // 'player1', 'player2', 'draw'
      })),
      combatLog: [],
    },
  };
};

export const initialGameState = (rounds: number): GameStateType => {
  return {
    winner: null,
    status: "waiting",
    currRound: 0,
    history: [],
    rounds: Array.from({ length: rounds }, () => ({
      player1Choice: "none",
      player2Choice: "none",
      winner: null, // 'player1', 'player2', 'draw'
    })),
    combatLog: [],
  };
};

export default initialGame;
