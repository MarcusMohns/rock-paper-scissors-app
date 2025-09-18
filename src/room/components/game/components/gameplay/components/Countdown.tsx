import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import { useEffect, useState } from "react";
import Zoom from "@mui/material/Zoom";

const Countdown = ({ handleEndRound }: { handleEndRound: () => void }) => {
  const TIMEOUT_SECONDS = 5;

  const [progress, setProgress] = useState(100);
  const [word, setWord] = useState<
    "Ready?" | "Rock" | "Paper" | "Scissors" | "Shoot!"
  >("Ready?");

  const handleSetWord = (progress: number) => {
    switch (progress) {
      case 100:
        setWord("Ready?");
        break;
      case 60:
        setWord("Rock");
        break;
      case 40:
        setWord("Paper");
        break;
      case 20:
        setWord("Scissors");
        break;
      case 0:
        setWord("Shoot!");
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    handleSetWord(progress);
  }, [progress]);

  useEffect(() => {
    const timerId = setTimeout(
      () => handleEndRound(),
      TIMEOUT_SECONDS * 1000 + 1000
      // Add a 1 second buffer to show the last word
    );
    const progressTimerId = setInterval(
      () =>
        setProgress((prevProgress) =>
          prevProgress > 0 ? prevProgress - 100 / TIMEOUT_SECONDS : 0
        ),
      1000
    );
    return () => {
      clearInterval(progressTimerId);
      clearTimeout(timerId);
    };
  }, [handleEndRound]);

  return (
    <Zoom in>
      <Box sx={{ width: "100%" }}>
        <Box sx={{ m: 2 }}>
          <Typography variant="h4" key={word}>
            {word}
          </Typography>
        </Box>
        <LinearProgress variant="determinate" value={progress} />
      </Box>
    </Zoom>
  );
};

export default Countdown;
