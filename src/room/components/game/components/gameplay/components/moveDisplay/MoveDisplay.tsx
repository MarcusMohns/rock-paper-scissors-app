import Stack from "@mui/material/Stack";
import type { RoundHistoryType, PlayersType } from "../../../../../../../types";
import Typography from "@mui/material/Typography";
import Move from "./components/Move";
import Box from "@mui/material/Box";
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
        justifyContent: "center",
        width: "100%",
      }}
    >
      <Move player={players.player1} playerChoice={round.player1Choice} />
      {round && round.winner && (
        <Typography
          variant="overline"
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box>
            {round.player1Choice} vs {round.player2Choice}
          </Box>
          {round.winner !== "draw" ? (
            <Stack
              direction="row"
              sx={{
                ml: "1px",
              }}
            >
              <Box
                sx={{
                  width: "100px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {round.winner.name}
              </Box>
              won!
            </Stack>
          ) : (
            "Draw"
          )}
        </Typography>
      )}
      <Move player={players.player2} playerChoice={round.player2Choice} />
    </Stack>
  );
};

export default MoveDisplay;
