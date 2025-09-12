import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type { RockPaperScissor, GameStateType } from "../../../../../types";
import Countdown from "./components/Countdown";
import { Stack } from "@mui/material";
import { socket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import CombatLog from "./components/CombatLog";
import { handleRegisterMove } from "../../gameSocketHandlers";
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

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    console.log(gameState, "gamestate");
    setGameState(gameState);
  }, []);

  const handleEndRound = useCallback(() => {
    setShowCountdown(false);
    handleRegisterMove(gameName, selected, user);
  }, [gameName, selected, user]);

  useEffect(() => {
    socket.on("roundEnded", handleSetGameState);

    return () => {
      socket.off("roundEnded", handleSetGameState);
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
        selected={selected}
        handleSetSelected={handleSetSelected}
      />
    </Box>
  );
};

export default Gameplay;
