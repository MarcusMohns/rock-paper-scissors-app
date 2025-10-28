import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { UserType } from "../../../../../../../../types";
import Zoom from "@mui/material/Zoom";

type MoveProps = {
  playerChoice: string;
  player: UserType;
  delay: string;
};

const allowedChoices = ["rock", "paper", "scissors"];

const Move = ({ playerChoice, player, delay }: MoveProps) => {
  const safeChoice = allowedChoices.includes(playerChoice)
    ? playerChoice
    : "none";
  // Defends against path traversal attacks
  return (
    <Zoom
      in={true}
      style={{
        transitionDelay: delay,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "primary.main",
          borderRadius: 2,
          boxShadow: 2,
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
          src={`/images/${safeChoice}.svg`}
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
