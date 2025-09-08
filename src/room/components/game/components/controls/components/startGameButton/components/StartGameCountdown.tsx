import Button from "@mui/material/Button";
import { useState, useEffect, useCallback } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import { socket, gamesSocket } from "../../../../../../../../socketio/socket";
import Zoom from "@mui/material/Zoom";

type StartGameButtonProps = {
  handleSetCountdownActive: (active: boolean) => void;
  handleStartGame: (gameName: string) => void;
  gameName: string;
};
const StartGameCountdown = ({
  handleSetCountdownActive,
  handleStartGame,
  gameName,
}: StartGameButtonProps) => {
  const [progress, setProgress] = useState<number>(100);

  const startGame = useCallback(() => {
    handleSetCountdownActive(false);
    handleStartGame(gameName);
  }, [handleSetCountdownActive, handleStartGame, gameName]);

  const cancelCountdown = useCallback(() => {
    gamesSocket.emit("cancelGameCountdown", gameName);
    handleSetCountdownActive(false);
  }, [handleSetCountdownActive, gameName]);

  useEffect(() => {
    const timerId = setTimeout(() => startGame(), 5000);
    const progressTimerId = setInterval(
      () =>
        setProgress((prevProgress) =>
          prevProgress > 0 ? prevProgress - 20 : 0
        ),
      1000
    );
    return () => {
      clearInterval(progressTimerId);
      clearTimeout(timerId);
    };
  }, [startGame]);

  useEffect(() => {
    socket.on("cancelCountdown", () => handleSetCountdownActive(false));

    return () => {
      socket.off("cancelCountdown", () => handleSetCountdownActive(false));
    };
  }, [handleSetCountdownActive]);

  return (
    <Zoom in={true}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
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
            <Typography variant="h4">{progress / 20}</Typography>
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
