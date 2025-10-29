import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import { Zoom } from "@mui/material";

type RatingProgressBarProps = {
  winner: boolean | "draw";
  oldRating: number;
  newRating: number;
};

const RatingProgressBar = ({
  winner,
  oldRating,
  newRating,
}: RatingProgressBarProps) => {
  const [rating, setRating] = useState(oldRating);
  useEffect(() => {
    const timeout = setTimeout(() => {
      setRating(newRating);
    }, 2000);
    return () => {
      clearTimeout(timeout);
    };
  }, [newRating]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        mt: 2,
        mb: 2,
        width: "100%",
      }}
    >
      <Typography fontSize={16} fontWeight={700}>
        Rating Change:
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          width: "75%",
          mx: "auto",
        }}
      >
        <Zoom in={true} style={{ transitionDelay: "1000ms" }}>
          <Typography fontSize={14}>
            {oldRating} → {newRating}
          </Typography>
        </Zoom>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          <Typography variant="overline">0</Typography>
          <LinearProgress
            variant="determinate"
            value={Math.min(100, Math.max(0, (rating / 2000) * 100))}
            sx={{ width: "100%", p: 1, mx: 1, boxShadow: 1, borderRadius: 1 }}
            color={winner === "draw" ? "info" : winner ? "success" : "error"}
          />
          <Typography variant="overline">2000</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default RatingProgressBar;
