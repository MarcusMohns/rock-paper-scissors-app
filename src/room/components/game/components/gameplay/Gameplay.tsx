import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState } from "react";
import type { RockPaperScissor } from "../../../../../types";
import Countdown from "./components/Countdown";
import { Stack } from "@mui/material";
type GameplayProps = {
  gameName: string;
  inGame: boolean;
  gameStatus: string;
  display: boolean;
};

const Gameplay = ({ gameName, inGame, gameStatus, display }: GameplayProps) => {
  const [selected, setSelected] = useState<RockPaperScissor>(null);

  const [showCountdown, setShowCountdown] = useState<boolean>(true);

  const handleSetSelected = useCallback((value: RockPaperScissor) => {
    setSelected(value);
  }, []);

  const handleEndRound = useCallback(() => {
    setShowCountdown(false);
    console.log("end round", selected);
    // Emit and register the results and start the next round
  }, [selected]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
      gap={5}
    >
      {showCountdown && gameStatus === "playing" && (
        <Countdown handleEndRound={handleEndRound} />
      )}
      <Stack direction="row">
        <PlayerDecision />
        <Box>Result</Box>
        <PlayerDecision />
      </Stack>
      <RockPaperScissorsToggle
        display={display}
        selected={selected}
        handleSetSelected={handleSetSelected}
      />
    </Box>
  );
};

export default Gameplay;
