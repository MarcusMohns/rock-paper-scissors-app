import Typography from "@mui/material/Typography";
import type { UserType } from "../../../../types";
import ChairAltIcon from "@mui/icons-material/ChairAlt";
import UserAvatar from "../../../../components/UserAvatar";
import Zoom from "@mui/material/Zoom";
import Box from "@mui/material/Box";
import { UserContext } from "../../../../Context";
import { useContext } from "react";

type PlayerProps = {
  player: UserType | null;
  winner: boolean;
};

const Player = ({ player, winner }: PlayerProps) => {
  const user = useContext(UserContext);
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
  const winnerStyles = {
    ...playerStyles,
    border: "5px solid",
    borderColor: "success.light",
  };
  return player ? (
    <Box sx={winner ? winnerStyles : playerStyles}>
      {user.id === player.id && <Typography variant="overline">YOU</Typography>}
      <Zoom in={winner}>
        <Box
          sx={{
            position: "absolute",
          }}
        >
          <Box sx={{ position: "relative", bottom: 30, right: 0, zIndex: 1 }}>
            <img src="images/crown.png" alt="crown" width="32" height="32" />
          </Box>
        </Box>
      </Zoom>

      <UserAvatar user={player} />
      <Typography>{player.name}</Typography>
    </Box>
  ) : (
    <Box sx={playerStyles}>
      <ChairAltIcon fontSize="large" />
      <Typography>Open</Typography>
    </Box>
  );
};

export default Player;
