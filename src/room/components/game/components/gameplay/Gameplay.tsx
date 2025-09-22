import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type {
  GameStateType,
  RoundType,
  PlayersType,
} from "../../../../../types";
import Countdown from "./components/Countdown";
import { gamesSocket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import { endRound, submitChoice } from "./gameLogic";
import MoveDisplay from "./components/MoveDisplay";

type GameplayProps = {
  gameName: string;
  inGame: boolean;
  players: PlayersType;
  gameState: GameStateType;
  handleSetGameState: (gameState: GameStateType) => void;
};
const Gameplay = ({
  gameName,
  inGame,
  players,
  gameState,
  handleSetGameState,
}: GameplayProps) => {
  console.log(gameState, "gameState");
  const user = useContext(UserContext);
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const [showRoundResult, setShowRoundResult] = useState<boolean>(false);

  const handleGameOver = useCallback(
    (state: GameStateType) => {
      setShowCountdown(false);
      handleSetGameState(state);
    },
    [handleSetGameState]
  );

  const handleUpdateChoices = useCallback(
    (rounds: RoundType[]) => {
      handleSetGameState({ ...gameState, rounds: rounds });
    },
    [gameState, handleSetGameState]
  );

  const handleSetShowCountdown = useCallback((bool: boolean) => {
    setShowCountdown(bool);
  }, []);

  const handleShowRoundResult = useCallback((bool: boolean) => {
    setShowRoundResult(bool);
  }, []);

  const handleEndRound = useCallback(() => {
    // This is called at the end of countdown
    endRound({
      gameName,
      players,
      gameState,
      handleSetShowCountdown,
      handleSetGameState,
      handleGameOver,
    });
  }, [
    gameName,
    players,
    gameState,
    handleSetShowCountdown,
    handleGameOver,
    handleSetGameState,
  ]);

  const handleSubmitChoice = useCallback(
    (selected: string | null) => {
      // TODO error handling if selected is null
      submitChoice({
        gameState,
        gameName,
        selected,
        user,
        handleSetGameState,
      });
    },
    [gameState, gameName, user, handleSetGameState]
  );

  useEffect(() => {
    gamesSocket.on("choiceSubmitted", handleUpdateChoices);
    return () => {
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
      <Box
        sx={{
          minHeight: "50px",
        }}
      >
        {showCountdown && <Countdown handleEndRound={handleEndRound} />}
        {showRoundResult && (
          <MoveDisplay round={gameState.rounds[gameState.currRound - 1]} />
        )}
      </Box>
      <RockPaperScissorsToggle
        display={inGame}
        handleSubmitChoice={handleSubmitChoice}
        combatLog={gameState.combatLog}
      />
    </Box>
  );
};

export default Gameplay;
