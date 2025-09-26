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
        flexDirection: playerNum === 1 ? "row-reverse" : "row",
        alignItems: "center",
        backgroundColor: "primary.dark",
        height: "100%",
        p: 2,
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontWeight: 900,
          mx: 5,
          textAlign: "center",
          lineHeight: 1,
          userSelect: "none",
          textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
          fontSize: { xs: "2.5rem", sm: "3rem", md: "4rem" },
        }}
      >
        {playerScore}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: playerNum === 1 ? "flex-start" : "flex-end",
        }}
      >
        <Typography
          variant="overline"
          sx={{
            maxWidth: "100px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontWeight: 900,
          }}
        >
          {playerName}
        </Typography>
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
