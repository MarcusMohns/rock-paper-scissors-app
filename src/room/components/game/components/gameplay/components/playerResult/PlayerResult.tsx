import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { MoveType } from "../../../../../../../types";
import WinCounter from "./components/WinCounter";
import PreviousMove from "./components/PreviousMove";

type PlayerResultProps = {
  playerNum: number;
  playerName: string;
  playerMoves: MoveType[];
  playerScore: number;
  roundQty: number;
};

const PlayerResult = ({
  playerNum,
  playerName,
  playerMoves,
  playerScore,
  roundQty,
}: PlayerResultProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "primary.dark",
        height: "100%",
        width: "100%",
        p: 2,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: 900,
          textAlign: "center",
          lineHeight: 1,
          userSelect: "none",
          textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
        }}
      >
        {playerScore}
      </Typography>
      <Typography
        variant="h5"
        sx={{
          textAlign: "center",
          overflow: "hidden",
          textOverflow: "ellipsis",
          fontWeight: 700,
          width: { xs: "50%" },
        }}
      >
        {playerName}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", md: "flex-start" },
        }}
      >
        <WinCounter roundQty={roundQty} playerMoves={playerMoves} />
        <Stack direction="row" spacing={1}>
          {playerMoves.map((playerMove, idx) => (
            <PreviousMove
              key={`previous-move-${playerNum}-${idx}`}
              playerMove={playerMove}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default PlayerResult;
