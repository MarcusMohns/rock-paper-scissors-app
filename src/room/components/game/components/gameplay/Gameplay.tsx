import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type {
  GameStateType,
  RoundType,
  PlayersType,
  ChoiceSubmittedResponseType,
  GameStateResponseType,
} from "../../../../../types";
import Countdown from "./components/Countdown";
import { Stack } from "@mui/material";
import { gamesSocket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import CombatLog from "./components/CombatLog";
import { getWinnerOfRound } from "./gameLogic";

type GameplayProps = {
  gameName: string;
  inGame: boolean;
  players: PlayersType;
  initialGameState: GameStateType;
};
const Gameplay = ({
  gameName,
  inGame,
  players,
  initialGameState,
}: GameplayProps) => {
  const user = useContext(UserContext);
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const [gameState, setGameState] = useState(initialGameState);

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    console.log("Setting game state");
    setGameState(gameState);
  }, []);

  const handleEndRound = useCallback(() => {
    setShowCountdown(false);
    const round = gameState.rounds[gameState.roundNum - 1];
    const winner = getWinnerOfRound(round, players);
    if (!round || !winner || winner === "error") return "error";

    const updatedGameState = { ...gameState };
    // Update this round winner
    updatedGameState.rounds[gameState.roundNum - 1].winner = winner;
    // Update combat log
    updatedGameState.combatLog = [
      ...gameState.combatLog,
      // TODO Make cooler probably
      `Round ${gameState.roundNum}: ${round.player1Choice} vs ${
        round.player2Choice
      } - ${winner === "draw" ? "Draw" : `${winner.name} won!`}`,
    ];
    // Update round number
    updatedGameState.roundNum = gameState.roundNum + 1;

    gamesSocket.emit(
      "endRound",
      gameName,
      updatedGameState,
      (response: GameStateResponseType) => {
        if (response.status === "ok" && response.gameState) {
          console.log(response);
          setGameState(response.gameState);
        } else {
          // todo error handling
          console.log("errror ending round endRound");
        }
      }
    );
  }, [gameName, players, gameState]);

  const handleSubmitChoice = (selected: string | null) => {
    const localRoundsState =
      gameState.rounds[gameState.roundNum - 1].player1Choice ||
      gameState.rounds[gameState.roundNum - 1].player2Choice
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
          setGameState((prevGameState) => ({
            ...prevGameState,
            rounds: response.updatedRounds,
          }));
        } else {
          console.error(response.status);
        }
      }
    );
  };

  const handleUpdateChoices = useCallback((rounds: RoundType[]) => {
    setGameState((prevGameState) => ({ ...prevGameState, rounds: rounds }));
  }, []);

  useEffect(() => {
    gamesSocket.on("roundEnded", handleSetGameState);
    gamesSocket.on("choiceSubmitted", handleUpdateChoices);
    return () => {
      gamesSocket.off("roundEnded", handleSetGameState);
      gamesSocket.off("choiceSubmitted", handleUpdateChoices);
    };
  }, [handleSetGameState, handleUpdateChoices]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
      gap={5}
    >
      <CombatLog log={gameState.combatLog} />
      {showCountdown && <Countdown handleEndRound={handleEndRound} />}
      <Stack direction="row">
        <PlayerDecision />
        <Box>Result</Box>
        <PlayerDecision />
      </Stack>
      <RockPaperScissorsToggle
        display={inGame}
        handleSubmitChoice={handleSubmitChoice}
      />
    </Box>
  );
};

export default Gameplay;
