import Box from "@mui/material/Box";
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
import MoveDisplay from "./components/moveDisplay/MoveDisplay";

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
  const user = useContext(UserContext);
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const [showRoundResult, setShowRoundResult] = useState<boolean>(false);

  const handleShowRoundResult = useCallback((bool: boolean) => {
    setShowRoundResult(bool);
  }, []);

  const handleGameOver = useCallback(() => {
    setShowCountdown(false);
  }, []);

  const handleUpdateChoices = useCallback(
    (rounds: RoundType[]) => {
      handleSetGameState({ ...gameState, rounds: rounds });
    },
    [gameState, handleSetGameState]
  );

  const handleSetShowCountdown = useCallback((bool: boolean) => {
    setShowCountdown(bool);
  }, []);

  const handleEndRound = useCallback(() => {
    // This is called at the end of countdown
    endRound({
      gameName,
      players,
      gameState,
      handleSetShowCountdown,
      handleShowRoundResult,
      handleSetGameState,
      handleGameOver,
    });
  }, [
    gameName,
    players,
    gameState,
    handleSetShowCountdown,
    handleShowRoundResult,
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
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "200px",
          width: "100%",
          backgroundColor: "background.default",
        }}
      >
        {showRoundResult && (
          <MoveDisplay
            round={gameState.history[gameState.history.length - 1]}
            players={players}
          />
        )}
        {showCountdown && <Countdown handleEndRound={handleEndRound} />}
      </Box>
      <RockPaperScissorsToggle
        display={inGame}
        handleSubmitChoice={handleSubmitChoice}
        history={gameState.history}
      />
    </Box>
  );
};

export default Gameplay;
