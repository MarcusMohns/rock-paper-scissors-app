import Stack from "@mui/material/Stack";
import type { RoundHistoryType, PlayersType } from "../../../../../../../types";
import Move from "./components/Move";
import RoundResult from "./components/RoundResult";
type MoveDisplayProps = {
  round: RoundHistoryType;
  players: PlayersType;
  isPlayer1: boolean;
};

const MoveDisplay = ({ round, players, isPlayer1 }: MoveDisplayProps) => {
  if (!round || !players.player1 || !players.player2 || !players) return;
  return (
    <Stack
      direction={isPlayer1 ? "column-reverse" : "column"}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <Move player={players.player1} playerChoice={round.player1Choice} />
      {round && round.winner && <RoundResult round={round} players={players} />}
      <Move player={players.player2} playerChoice={round.player2Choice} />
    </Stack>
  );
};

export default MoveDisplay;
