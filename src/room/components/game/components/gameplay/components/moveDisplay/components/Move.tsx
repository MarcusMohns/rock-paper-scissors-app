import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Zoom from "@mui/material/Zoom";
import type { UserType } from "../../../../../../../../types";

type MoveProps = {
  playerChoice: string;
  player: UserType;
};

const Move = ({ playerChoice, player }: MoveProps) => {
  return (
    <Zoom in={true}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.paper",
          p: 2,
          borderRadius: 2,
          boxShadow: 3,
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
          src={`/images/${playerChoice}.png`}
          alt={playerChoice}
          width={50}
          height={50}
        />
        <Typography variant="subtitle2">{playerChoice}</Typography>
      </Box>
    </Zoom>
  );
};

export default Move;
