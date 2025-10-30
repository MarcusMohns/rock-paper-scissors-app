import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { MoveType } from "../../../../../../../types";
import WinCounter from "./components/WinCounter";
import PreviousMove from "./components/PreviousMove";
import { useEffect, useState } from "react";
import Zoom from "@mui/material/Zoom";
import { memo } from "react";

type PlayerResultProps = {
  elementIndex: number;
  isPlayer1: boolean;
  playerName: string | false;
  playerMoves: MoveType[];
  playerScore: number;
  roundQty: number;
};

const PlayerResult = ({
  elementIndex,
  isPlayer1,
  playerName,
  playerMoves,
  playerScore,
  roundQty,
}: PlayerResultProps) => {
  const previousMoves = Array.from({ length: roundQty }, (_, idx) =>
    playerMoves[idx] ? playerMoves[idx] : { move: "tbd", won: false }
  );

  const [transitionPlaying, setTransitionPlaying] = useState(false);

  useEffect(() => {
    if (playerScore === 0) return;
    setTransitionPlaying(true);
    const timeout = setTimeout(() => {
      setTransitionPlaying(false);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [playerScore]);

  return (
    <Box
      className="player-result"
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "primary.main",
        height: "100%",
        width: "100%",
        p: 2,
      }}
    >
      <Stack direction="row">
        <Typography
          key={playerScore}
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
        <Zoom in={transitionPlaying} timeout={200}>
          <Box
            sx={{
              fontSize: 17,
              fontWeight: 900,
            }}
          >
            +1
          </Box>
        </Zoom>
      </Stack>
      <Box
        sx={{
          display: "flex",
          flexDirection: isPlayer1
            ? // TODO SIMPLIFY
              elementIndex === 1
              ? "column-reverse"
              : "column"
            : elementIndex === 2
            ? "column-reverse"
            : "column",
          // Puts PreviousMoves closest to the board no matter which player it is
          alignItems: "center",
          justifyContent: "center",
          width: { xs: "50%" },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            textAlign: "center",
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontWeight: 700,
            width: { xs: "50%" },
            userSelect: "none",
            opacity: playerName ? 1 : 0.4,
          }}
        >
          {playerName ? playerName : "Empty"}
        </Typography>
        <Stack direction="row" spacing={1}>
          {previousMoves.map((playerMove, idx) => (
            <PreviousMove
              key={`previous-move-${elementIndex}-${idx}`}
              playerMove={playerMove}
            />
          ))}
        </Stack>
      </Box>
      <WinCounter roundQty={roundQty} playerMoves={playerMoves} />
    </Box>
  );
};

export default memo(PlayerResult);
