import Button from "@mui/material/Button";
import { useState, useEffect, useCallback } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import { socket, gamesSocket } from "../../../../../../../../socketio/socket";
import Zoom from "@mui/material/Zoom";
import { handleStartGame } from "../../../../../gameSocketHandlers";

type StartGameButtonProps = {
  handleSetCountdownActive: (active: boolean) => void;
  handleShowIngameCountdown: (bool: boolean) => void;
  gameName: string;
};
const PROGRESS_STEP = 20;

const StartGameCountdown = ({
  handleSetCountdownActive,
  handleShowIngameCountdown,
  gameName,
}: StartGameButtonProps) => {
  const [progress, setProgress] = useState<number>(100);

  const startGame = useCallback(() => {
    handleStartGame(gameName);
    handleSetCountdownActive(false);
    handleShowIngameCountdown(true);
  }, [handleSetCountdownActive, handleShowIngameCountdown, gameName]);

  const cancelCountdown = useCallback(() => {
    gamesSocket.emit("cancelGameCountdown", gameName);
    handleSetCountdownActive(false);
  }, [handleSetCountdownActive, gameName]);

  useEffect(() => {
    const timerId = setTimeout(() => startGame(), 5000);
    const progressTimerId = setInterval(
      () =>
        setProgress((prevProgress) =>
          prevProgress > 0 ? prevProgress - PROGRESS_STEP : 0
        ),
      1000
    );
    return () => {
      clearInterval(progressTimerId);
      clearTimeout(timerId);
    };
  }, [startGame]);

  useEffect(() => {
    const cancelCountdownHandler = () => handleSetCountdownActive(false);
    socket.on("cancelCountdown", cancelCountdownHandler);

    return () => {
      socket.off("cancelCountdown", cancelCountdownHandler);
    };
  }, [handleSetCountdownActive]);

  return (
    <Zoom in={true}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          minHeight: "150px",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <CircularProgress
            variant="determinate"
            color={
              progress >= 80 ? "error" : progress >= 40 ? "warning" : "success"
            }
            value={progress}
            size={100}
          />
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Typography variant="h4">{progress / PROGRESS_STEP}</Typography>
          </Box>
        </Box>
        <Zoom in={true} timeout={500}>
          <Button variant="contained" color="error" onClick={cancelCountdown}>
            Cancel
          </Button>
        </Zoom>
      </Box>
    </Zoom>
  );
};

export default StartGameCountdown;
