import Box from "@mui/material/Box";
import type { MoveType } from "../../../../../../../../types";

type PreviousMoveProps = {
  playerMove: MoveType;
};
const PreviousMove = ({ playerMove }: PreviousMoveProps) => {
  return (
    <Box
      sx={{
        backgroundColor: "background.paper",
        borderRadius: 1,
        p: 0.5,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: 1,
        border: playerMove.won ? "2px solid" : "2px solid transparent",
        borderColor: playerMove.won ? "success.main" : "transparent",
      }}
    >
      <img
        src={`/images/${playerMove.move}.png`}
        alt={playerMove.move}
        width={30}
        height={30}
      />
    </Box>
  );
};

export default PreviousMove;
