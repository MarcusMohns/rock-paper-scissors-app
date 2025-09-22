import type {
  RoundType,
  PlayersType,
  GameStateType,
  GameStateResponseType,
  ChoiceSubmittedResponseType,
  UserType,
} from "../../../../../types";
import { gamesSocket } from "../../../../../socketio/socket";
export const getWinnerOfRound = (round: RoundType, players: PlayersType) => {
  const player1Choice = round.player1Choice;
  const player2Choice = round.player2Choice;
  if (player2Choice === null || player1Choice === null) {
    return "error";
  }
  if (player1Choice === player2Choice) {
    return "draw";
  } else if (player1Choice === "none") {
    return players.player2;
  } else if (player2Choice === "none") {
    return players.player1;
  } else if (
    (player1Choice === "rock" && player2Choice === "scissors") ||
    (player1Choice === "paper" && player2Choice === "rock") ||
    (player1Choice === "scissors" && player2Choice === "paper")
  ) {
    return players.player1;
  } else {
    return players.player2;
  }
};

const getWinnerOfGame = (gameState: GameStateType, players: PlayersType) => {
  let player1Score = 0;
  let player2Score = 0;
  gameState.rounds.forEach((round) => {
    if (!round.winner || !players || !players.player1 || !players.player2)
      return;
    if (round.winner.id === players.player1.id) {
      player1Score += 1;
    } else if (round.winner === players.player2) {
      player2Score += 1;
    }
  });

  if (player1Score / gameState.rounds.length > 0.5) {
    // If player1 has won more than 50% of the rounds
    return players.player1;
  } else if (player2Score / gameState.rounds.length > 0.5) {
    return players.player2;
  } else if (player1Score === player2Score) {
    return "draw";
  } else {
    return null;
  }
};

// End round
interface endRoundProps {
  gameName: string;
  players: PlayersType;
  gameState: GameStateType;
  handleSetShowCountdown: (bool: boolean) => void;
  handleShowRoundResult: (bool: boolean) => void;
  handleSetGameState: (gameState: GameStateType) => void;
  handleGameOver: () => void;
}

export const endRound = ({
  gameName,
  players,
  gameState,
  handleSetShowCountdown,
  handleShowRoundResult,
  handleSetGameState,
  handleGameOver,
}: endRoundProps) => {
  handleSetShowCountdown(false);
  const round = gameState.rounds[gameState.currRound - 1];
  const winner = getWinnerOfRound(round, players);
  if (!round || !winner || winner === "error") return "error";
  const updatedGameState = { ...gameState };

  if (winner === "draw") {
    // Uppdate combatlog only, do not progress to next round.
    updatedGameState.combatLog = [
      ...gameState.combatLog,
      `Round ${gameState.currRound}: ${round.player1Choice} vs ${round.player2Choice} - Draw`,
    ];
  } else {
    updatedGameState.rounds[gameState.currRound - 1].winner = winner;
    updatedGameState.combatLog = [
      ...gameState.combatLog,
      // TODO Make cooler probably
      `Round ${gameState.currRound}: ${round.player1Choice} vs ${
        round.player2Choice
      } - ${`${winner.name} won!`}`,
    ];
    const gameWinner = getWinnerOfGame(updatedGameState, players);
    if (
      gameState.currRound >= gameState.rounds.length ||
      gameWinner ||
      gameWinner === "draw"
    ) {
      // If last round, or game has a winner - end game
      updatedGameState.winner = gameWinner;
      updatedGameState.status = "finished";
    } else {
      // Otherwise progress to next round
      updatedGameState.currRound = gameState.currRound + 1;
    }
  }

  // Only add to history if winner is not "error"
  updatedGameState.history = [
    ...gameState.history,
    {
      player1Choice: round.player1Choice,
      player2Choice: round.player2Choice,
      winner: winner,
    },
  ];

  gamesSocket.emit(
    "endRound",
    gameName,
    updatedGameState,
    (response: GameStateResponseType) => {
      if (response.status === "ok" && response.gameState) {
        handleSetGameState(response.gameState);
        handleShowRoundResult(true);
        if (response.gameState.status === "finished") {
          handleGameOver();
        } else {
          setTimeout(() => {
            handleShowRoundResult(false);
            handleSetShowCountdown(true);
          }, 3000);
        }
      } else {
        // todo error handling
        console.log("errror ending round endRound");
      }
    }
  );
};

interface submitChoiceProps {
  gameState: GameStateType;
  gameName: string;
  selected: string | null;
  user: UserType;
  handleSetGameState: (gameState: GameStateType) => void;
}

export const submitChoice = ({
  gameState,
  gameName,
  selected,
  user,
  handleSetGameState,
}: submitChoiceProps) => {
  const localRoundsState =
    gameState.rounds[gameState.currRound - 1].player1Choice ||
    gameState.rounds[gameState.currRound - 1].player2Choice
      ? gameState.rounds
      : null;
  gamesSocket.emit(
    "submitChoice",
    gameName,
    selected,
    localRoundsState,
    user,
    (response: ChoiceSubmittedResponseType) => {
      if (response.status === "ok") {
        handleSetGameState({
          ...gameState,
          rounds: response.updatedRounds,
        });
      } else {
        console.error(response.status);
      }
    }
  );
};
