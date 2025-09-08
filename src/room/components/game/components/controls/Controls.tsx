import RockPaperScissorToggle from "./components/RockPaperScissorToggle";
import ActionButtons from "./components/ActionButtons";
import StartGameButton from "./components/startGameButton/StartGameButton";
import Stack from "@mui/material/Stack";
import type { StatusType } from "../../../../../types";

type ControlsProps = {
  inGame: boolean;
  gameStatus: StatusType;
  gameName: string;
  handleStartGame: (gameName: string) => void;
};

const Controls = ({
  gameName,
  handleStartGame,
  inGame,
  gameStatus,
}: ControlsProps) => {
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
        handleStartGame={handleStartGame}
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
