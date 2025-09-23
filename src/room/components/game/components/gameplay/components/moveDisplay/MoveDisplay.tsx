import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import type { RoundHistoryType } from "../../../../../../../types";
import Typography from "@mui/material/Typography";
import Move from "./components/Move";

type MoveDisplayProps = {
  round: RoundHistoryType;
};

const MoveDisplay = ({ round }: MoveDisplayProps) => {
  if (!round) return <Box>No moves yet</Box>;
  return (
    <Stack
      direction="row"
      sx={{
        display: "flex",
        alignItems: "center",
      }}
      gap={2}
    >
      <Move playerChoice={round.player1Choice} />
      <Typography variant="h5">VS</Typography>
      <Move playerChoice={round.player2Choice} />
    </Stack>
  );
};

export default MoveDisplay;
