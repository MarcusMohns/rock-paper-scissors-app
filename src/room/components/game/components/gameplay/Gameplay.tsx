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
import { Stack } from "@mui/material";
import { gamesSocket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import CombatLog from "./components/CombatLog";
import { endRound, submitChoice } from "./gameLogic";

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
    setGameState(gameState);
  }, []);

  const handleGameOver = (state: GameStateType) => {
    setShowCountdown(false);
    console.log("GAME OVER!! =) hehe");
    // setGameState((prevGameState) => ({ ...prevGameState, winner: "draw" }));
    return;
  };

  const handleUpdateChoices = useCallback((rounds: RoundType[]) => {
    setGameState((prevGameState) => ({ ...prevGameState, rounds: rounds }));
  }, []);

  const handleSetShowCountdown = useCallback((bool: boolean) => {
    setShowCountdown(bool);
  }, []);

  const handleEndRound = useCallback(() => {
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
