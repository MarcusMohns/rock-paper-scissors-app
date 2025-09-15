import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type { GameStateType } from "../../../../../types";
import Countdown from "./components/Countdown";
import { Stack } from "@mui/material";
import { gamesSocket, socket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import CombatLog from "./components/CombatLog";
type GameplayProps = {
  gameName: string;
  inGame: boolean;
  initialGameState: GameStateType;
};
const Gameplay = ({ gameName, inGame, initialGameState }: GameplayProps) => {
  const user = useContext(UserContext);
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const [gameState, setGameState] = useState(initialGameState);

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    setGameState(gameState);
  }, []);

  const handleEndRound = useCallback(() => {
    setShowCountdown(false);
    // Update gamestate with winner and relevant info and emit endRound to register that info on the server
    socket.emit("endRound", gameName, gameState, (response: any) => {
      if (response.status === "ok") {
        // If all goes win display a winner! thing etc
      }
    });
  }, []);

  useEffect(() => {
    // socket.on("roundEnded", handleSetGameState);
    gamesSocket.on("moveRegistered", handleSetGameState);
    return () => {
      // socket.off("roundEnded", handleSetGameState);
      gamesSocket.off("moveRegistered", handleSetGameState);
    };
  }, [handleSetGameState]);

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
        gameName={gameName}
        user={user}
      />
    </Box>
  );
};

export default Gameplay;
