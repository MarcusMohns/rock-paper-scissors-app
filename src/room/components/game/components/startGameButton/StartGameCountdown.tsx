import Button from "@mui/material/Button";
import { useState, useEffect, useCallback } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

type StartGameButtonProps = {
  handleSetCountDownActive: (active: boolean) => void;
  handleStartGame: () => void;
};
const StartGameCountdown = ({
  handleSetCountDownActive,
  handleStartGame,
}: StartGameButtonProps) => {
  const [progress, setProgress] = useState<number>(100);

  const startGame = useCallback(() => {
    handleSetCountDownActive(false);
    handleStartGame();
  }, [handleSetCountDownActive, handleStartGame]);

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

  return (
    <Box>
      <Typography variant="overline">Game starting</Typography>
      <Box sx={{ position: "relative" }}>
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
      <Button
        variant="contained"
        color="error"
        onClick={() => handleSetCountDownActive(false)}
      >
        Cancel
      </Button>
    </Box>
  );
};

export default StartGameCountdown;
