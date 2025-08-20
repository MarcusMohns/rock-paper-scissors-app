import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { UserType } from "../../../../types";
import ChairAltIcon from "@mui/icons-material/ChairAlt";
import UserAvatar from "../../../../components/UserAvatar";
import Button from "@mui/material/Button";

type PlayerProps = {
  player: UserType | null;
  createOrJoinGame: () => void;
};

const Player = ({ player, createOrJoinGame }: PlayerProps) => {
  const playerStyles = {
    p: 5,
    width: { xs: "125px", lg: "200px" },
    height: { xs: "125px", lg: "200px" },
    minWidth: "125px",
    minHeight: "125px",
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
      <UserAvatar user={player} />
      <Typography>{player.name}</Typography>
    </Box>
  ) : (
    <Box sx={playerStyles}>
      <ChairAltIcon fontSize="large" />
      <Typography>Open</Typography>
      <Button variant="contained" color="primary" onClick={createOrJoinGame}>
        Join
      </Button>
    </Box>
  );
};

export default Player;
