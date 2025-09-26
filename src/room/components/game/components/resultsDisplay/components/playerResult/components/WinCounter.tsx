import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { MoveType } from "../../../../../../../../types";
type WinCounterProps = {
  roundQty: number;
  playerMoves: MoveType[];
};
const WinCounter = ({ roundQty, playerMoves }: WinCounterProps) => {
  const StyledWinBox = (win: boolean | null) => {
    return (
      <Box
        sx={{
          width: 10,
          height: 20,
          borderRadius: 0.5,
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: win === null ? "grey" : win ? "green" : "red",
        }}
      />
    );
  };
  return (
    <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
      {[...Array(roundQty)].map((_, idx) => {
        const move = playerMoves[idx];
        return (
          <div key={`wincounter-${idx}`}>
            {StyledWinBox(move ? move.won : null)}
          </div>
        );
      })}
    </Stack>
  );
};

export default WinCounter;
