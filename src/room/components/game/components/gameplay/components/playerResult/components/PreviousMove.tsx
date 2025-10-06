import Box from "@mui/material/Box";
import type { MoveType } from "../../../../../../../../types";

type PreviousMoveProps = {
  playerMove: MoveType;
};
const allowedMoves = ["rock", "paper", "scissors"];

const PreviousMove = ({ playerMove }: PreviousMoveProps) => {
  const safeMove = allowedMoves.includes(playerMove.move)
    ? playerMove.move
    : "rock";
  // Defends against path traversal attacks
  return (
    <Box
      sx={{
        backgroundColor: "background.defuault",
        borderRadius: 1,
        p: 0.5,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: 1,
        border: playerMove.won ? "2px solid" : "2px solid transparent",
        borderColor: playerMove.won ? "success.dark" : "error.main",
      }}
    >
      <img
        src={`/images/${safeMove}.png`}
        alt={safeMove}
        width={30}
        height={30}
      />
    </Box>
  );
};

export default PreviousMove;
