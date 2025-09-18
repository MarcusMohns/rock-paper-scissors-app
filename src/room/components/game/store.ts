import type {
  GameType,
  GameStateType,
  RoundType,
  PlayersType,
} from "../../../types";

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
    rounds: Array.from({ length: rounds }, () => ({
      player1Choice: "none",
      player2Choice: "none",
      winner: null, // 'player1', 'player2', 'draw'
    })),
    combatLog: [],
  };
};

export const getWinner = (rounds: RoundType[], players: PlayersType) => {
  if (!players.player1 || !players.player2) return null;
  let player1Wins = 0;
  let player2Wins = 0;
  rounds.forEach((round) => {
    if (!round.winner) return;

    if (round.winner.id === players.player1?.id) {
      player1Wins += 1;
    } else if (round.winner.id === players.player2?.id) {
      player2Wins += 1;
    }
  });

  if (player1Wins > player2Wins) {
    return players.player1;
  } else if (player2Wins > player1Wins) {
    return players.player2;
  } else {
    console.log(
      "player1Wins",
      player1Wins,
      "player2Wins",
      player2Wins,
      "player1",
      players.player1,
      "player2",
      players.player2
    );
    return null; // It's a draw
  }
};

export default initialGame;
