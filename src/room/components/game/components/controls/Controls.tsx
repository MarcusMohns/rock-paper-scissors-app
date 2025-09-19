import ActionButtons from "./components/ActionButtons";
import StartGameButton from "./components/startGameButton/StartGameButton";
import Stack from "@mui/material/Stack";
import type { StatusType } from "../../../../../types";
import { memo } from "react";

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
      <ActionButtons
        gameStatus={gameStatus}
        gameName={gameName}
        inGame={inGame}
      />
    </Stack>
  );
};

export default memo(Controls);
