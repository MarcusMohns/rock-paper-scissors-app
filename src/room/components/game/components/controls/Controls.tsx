import RockPaperScissorToggle from "./components/RockPaperScissorToggle";
import ActionButtons from "./components/ActionButtons";
import StartGameButton from "./components/startGameButton/StartGameButton";
import Stack from "@mui/material/Stack";
import type { StatusType } from "../../../../../types";

type ControlsProps = {
  inGame: boolean;
  gameStatus: StatusType;
  gameName: string;
};

const Controls = ({ gameName, inGame, gameStatus }: ControlsProps) => {
  return (
    <Stack
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "410px",
        justifyContent: "space-around",
      }}
    >
      <StartGameButton
        display={inGame && gameStatus === "waiting"}
        gameName={gameName}
      />
      <RockPaperScissorToggle display={inGame && gameStatus === "playing"} />
      <ActionButtons
        gameStatus={gameStatus}
        gameName={gameName}
        inGame={inGame}
      />
    </Stack>
  );
};

export default Controls;
