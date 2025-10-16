import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type {
  RoundHistoryType,
  PlayersType,
} from "../../../../../../../../types";

type MoveDisplayProps = {
  round: RoundHistoryType;
  players: PlayersType;
};
const RoundResult = ({ round, players }: MoveDisplayProps) => {
  if (!players.player1 || !players.player2) return;

  const moveStyles = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    m: 0.2,
    p: 0.5,
    height: "max-content",
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        backgroundColor: "primary.main",
        alignItems: "center",
        borderTop: "1px solid",
        borderBottom: "1px solid",
        borderColor: "divider",
        m: 3,
      }}
    >
      {round.winner !== "draw" ? (
        <Box
          sx={{ display: "flex", alignItems: "center", flexDirection: "row" }}
        >
          <Typography
            sx={{
              borderRadius: 2,
            }}
          >
            {players.player1.id === round.winner.id ? (
              <Box>
                <Box sx={moveStyles}>
                  {round.player1Choice}
                  <img
                    src={`/images/${round.player1Choice}.png`}
                    alt={round.player1Choice}
                    width={20}
                    height={20}
                  />
                </Box>
                <Typography>beats</Typography>
                <Box sx={moveStyles}>
                  {round.player2Choice}
                  <img
                    src={`/images/${round.player2Choice}.png`}
                    alt={round.player2Choice}
                    width={20}
                    height={20}
                  />
                </Box>
              </Box>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Box sx={moveStyles}>
                  {round.player2Choice}
                  <img
                    src={`/images/${round.player2Choice}.png`}
                    alt={round.player2Choice}
                    width={20}
                    height={20}
                  />
                </Box>
                <Typography>beats</Typography>
                <Box sx={moveStyles}>
                  {round.player1Choice}
                  <img
                    src={`/images/${round.player1Choice}.png`}
                    alt={round.player1Choice}
                    width={20}
                    height={20}
                  />
                </Box>
              </Box>
            )}
          </Typography>
          <Typography
            sx={{
              fontWeight: "bold",
              backgroundColor: "primary.dark",
              borderRadius: 2,
              p: 0.5,
            }}
          >
            {round.winner.name} wins!
          </Typography>
        </Box>
      ) : (
        <Typography>Draw</Typography>
      )}
    </Box>
  );
};

export default RoundResult;
