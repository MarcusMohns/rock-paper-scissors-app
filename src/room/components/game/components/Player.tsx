import Typography from "@mui/material/Typography";
import type { UserType } from "../../../../types";
import ChairAltIcon from "@mui/icons-material/ChairAlt";
import UserAvatar from "../../../../components/UserAvatar";
import Zoom from "@mui/material/Zoom";
import Fade from "@mui/material/Fade";
import Box from "@mui/material/Box";

type PlayerProps = {
  player: UserType | null;
  winner: boolean;
};

const winnerCrown = (
  <Zoom in={true}>
    <Box
      sx={{
        position: "absolute",
      }}
    >
      <Box
        sx={{
          position: "relative",
          bottom: 20,
          left: 4,
          zIndex: 1,
        }}
      >
        <img src="images/crown.png" alt="crown" width="32" height="32" />
      </Box>
    </Box>
  </Zoom>
);

const Player = ({ player, winner }: PlayerProps) => {
  const playerStyles = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "primary.main",
    p: 2,
    boxShadow: 1,
    border: "2px solid",
    borderColor: "primary.dark",
    borderRadius: 2,
    width: "200px",
    height: "80px",
  };
  const winnerStyles = {
    ...playerStyles,
    borderColor: "success.light",
  };
  return player ? (
    <Box sx={winner ? winnerStyles : playerStyles}>
      <Zoom in={true}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          {winner && winnerCrown}
          <UserAvatar user={player} />
          <Typography
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "100px",
              ml: 1,
            }}
          >
            {player.name}
          </Typography>
        </Box>
      </Zoom>
    </Box>
  ) : (
    <Box sx={playerStyles}>
      <Fade in={true}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <ChairAltIcon fontSize="large" />
          <Typography>Open</Typography>
        </Box>
      </Fade>
    </Box>
  );
};

export default Player;
