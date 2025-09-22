import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import type { RoundType } from "../../../../../../types";

type MoveDisplayProps = {
  round: RoundType;
};

const MoveDisplay = ({ round }: MoveDisplayProps) => {
  console.log(round);
  return (
    <Stack direction="row">
      <Box>{round.player1Choice}</Box>
      <Box>VS</Box>
      <Box>{round.player2Choice}</Box>
    </Stack>
  );
};

export default MoveDisplay;
