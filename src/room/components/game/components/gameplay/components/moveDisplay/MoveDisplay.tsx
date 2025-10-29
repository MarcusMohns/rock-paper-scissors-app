import Stack from "@mui/material/Stack";
import type { RoundHistoryType, PlayersType } from "../../../../../../../types";
import Move from "./components/Move";
import RoundResult from "./components/RoundResult";
import Typography from "@mui/material/Typography";
type MoveDisplayProps = {
  round: RoundHistoryType;
  players: PlayersType;
  isPlayer1: boolean;
};

const MoveDisplay = ({ round, players, isPlayer1 }: MoveDisplayProps) => {
  if (!round || !players.player1 || !players.player2 || !players)
    return <Typography>Loading</Typography>;
  return (
    <Stack
      direction={isPlayer1 ? "column-reverse" : "column"}
      // Make sure the board is always turned in such a way that our moves are at the bottom.
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <Move
        player={players.player1}
        playerChoice={round.player1Choice}
        // isOpponent checks if this move is from the player or the opponent
        delay={isPlayer1 ? "0ms" : "500ms"}
      />
      {round && round.winner && <RoundResult round={round} players={players} />}
      <Move
        player={players.player2}
        playerChoice={round.player2Choice}
        delay={isPlayer1 ? "500ms" : "0ms"}
      />
    </Stack>
  );
};

export default MoveDisplay;
