import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import type { RoundHistoryType } from "../../../../../../types";

type MoveDisplayProps = {
  round: RoundHistoryType;
};

const MoveDisplay = ({ round }: MoveDisplayProps) => {
  if (!round) return <Box>No moves yet</Box>;
  return (
    <Stack direction="row">
      <Box>{round.player1Choice}</Box>
      <Box>VS</Box>
      <Box>{round.player2Choice}</Box>
    </Stack>
  );
};

export default MoveDisplay;
