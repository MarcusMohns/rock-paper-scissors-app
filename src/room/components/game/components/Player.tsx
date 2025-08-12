import { Avatar } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { UserType } from "../../../../types";
const Player = ({ player }: { player: UserType | undefined }) => {
  const playerStyles = {
    height: "100%",
    p: 5,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "background.paper",
    boxShadow: 1,
    borderRadius: 2,
  };
  return player ? (
    <Box sx={playerStyles}>
      <Avatar sx={{ bgcolor: player.color }} alt={player.name}>
        {player.name[0]}
      </Avatar>
      <Typography>{player.name}</Typography>
    </Box>
  ) : (
    <Box sx={playerStyles}>
      <Avatar sx={{ bgcolor: "info.main" }} alt="Name">
        N
      </Avatar>
      <Typography>Waiting...</Typography>
    </Box>
  );
};

export default Player;
