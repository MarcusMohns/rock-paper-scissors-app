import Stack from "@mui/material/Stack";
import type { RoundHistoryType, PlayersType } from "../../../../../../../types";
import Typography from "@mui/material/Typography";
import Move from "./components/Move";
type MoveDisplayProps = {
  round: RoundHistoryType;
  players: PlayersType;
};

const MoveDisplay = ({ round, players }: MoveDisplayProps) => {
  if (!round || !players.player1 || !players.player2)
    return (
      <Typography color="error">Error, no round or players found</Typography>
    );
  return (
    <Stack
      direction="row"
      sx={{
        display: "flex",
        alignItems: "center",
        mt: 5,
      }}
      gap={2}
    >
      <Move player={players.player1} playerChoice={round.player1Choice} />
      <Typography variant="h5">VS</Typography>
      <Move player={players.player2} playerChoice={round.player2Choice} />
    </Stack>
  );
};

export default MoveDisplay;
