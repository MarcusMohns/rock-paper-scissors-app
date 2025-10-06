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
  const playerStyles = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };
  const winnerStyles = {
    ...playerStyles,
    border: "5px solid",
    borderColor: "success.light",
  };
  return player ? (
    <Box sx={winner ? winnerStyles : playerStyles}>
      {winner && (
        <Zoom in={true}>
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
      )}
      <Zoom in={true}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "primary.main",
            p: 2,
            boxShadow: 1,
            borderRadius: 2,
          }}
        >
          <UserAvatar user={player} />
          <Typography
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "100px",
            }}
          >
            {player.name}
          </Typography>
        </Box>
      </Zoom>
    </Box>
  ) : (
    <Box sx={playerStyles}>
      <Zoom in={true}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "primary.dark",
            p: 2,
            boxShadow: 1,
            borderRadius: 2,
            width: "150px",
          }}
        >
          <ChairAltIcon fontSize="large" />
          <Typography>Open</Typography>
        </Box>
      </Zoom>
    </Box>
  );
};

export default Player;
