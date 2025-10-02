import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Zoom from "@mui/material/Zoom";
import type { UserType } from "../../../../../../../../types";

type MoveProps = {
  playerChoice: string;
  player: UserType;
};

const allowedChoices = ["rock", "paper", "scissors"];

const Move = ({ playerChoice, player }: MoveProps) => {
  const safeChoice = allowedChoices.includes(playerChoice)
    ? playerChoice
    : "none";
  // Defends against path traversal attacks
  return (
    <Zoom in={true}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "primary.dark",
          borderRadius: 2,
          boxShadow: 1,
          minWidth: "150px",
        }}
      >
        <Typography
          variant="overline"
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "120px",
          }}
        >
          {player.name}
        </Typography>
        <img
          src={`/images/${safeChoice}.png`}
          alt={safeChoice}
          width={50}
          height={50}
        />
        <Typography variant="overline">{safeChoice}</Typography>
      </Box>
    </Zoom>
  );
};

export default Move;
