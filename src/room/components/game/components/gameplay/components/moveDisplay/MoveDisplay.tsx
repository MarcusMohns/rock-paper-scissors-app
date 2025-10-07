import Stack from "@mui/material/Stack";
import type { RoundHistoryType, PlayersType } from "../../../../../../../types";
import Typography from "@mui/material/Typography";
import Move from "./components/Move";
type MoveDisplayProps = {
  round: RoundHistoryType;
  players: PlayersType;
  isPlayer1: boolean;
};

const MoveDisplay = ({ round, players, isPlayer1 }: MoveDisplayProps) => {
  if (!round || !players.player1 || !players.player2) return;
  return (
    <Stack
      direction={isPlayer1 ? "column-reverse" : "column"}
      sx={{
        display: "flex",
        alignItems: "center",
      }}
    >
      <Move player={players.player1} playerChoice={round.player1Choice} />
      <Typography variant="overline" fontWeight={900}>
        VS
      </Typography>
      <Move player={players.player2} playerChoice={round.player2Choice} />
    </Stack>
  );
};

export default MoveDisplay;
