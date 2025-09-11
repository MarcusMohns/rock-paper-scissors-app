import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type { RockPaperScissor, GameStateType } from "../../../../../types";
import Countdown from "./components/Countdown";
import { Stack } from "@mui/material";
import { gameSocket, socket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import CombatLog from "./components/CombatLog";
type GameplayProps = {
  gameName: string;
  inGame: boolean;
  initialGameState: GameStateType;
};
const Gameplay = ({ gameName, inGame, initialGameState }: GameplayProps) => {
  const user = useContext(UserContext);
  const [selected, setSelected] = useState<RockPaperScissor>("none");
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const [gameState, setGameState] = useState(initialGameState);

  const handleSetSelected = useCallback((value: RockPaperScissor) => {
    setSelected(value);
  }, []);

  const handleEndRound = useCallback(() => {
    setShowCountdown(false);
    gameSocket.emit("endRound", gameName, selected, user, (response) => {
      if (response.status === "ok") {
        // Emit and register the results and start the next round
        console.log("round ended! :)");
      }
    });
  }, [selected]);

  useEffect(() => {
    socket.on("roundEnded", handleEndRound);

    return () => {
      socket.off("roundEnded", handleEndRound);
    };
  }, [handleEndRound]);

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
      {showCountdown && gameState.status === "playing" && (
        <Countdown handleEndRound={handleEndRound} />
      )}
      <Stack direction="row">
        <PlayerDecision />
        <Box>Result</Box>
        <PlayerDecision />
      </Stack>
      <RockPaperScissorsToggle
        display={inGame && gameState.status === "playing"}
        selected={selected}
        handleSetSelected={handleSetSelected}
      />
    </Box>
  );
};

export default Gameplay;
