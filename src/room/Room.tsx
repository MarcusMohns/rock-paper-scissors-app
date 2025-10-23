import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import UserListPopover from "./components/UserListPopover";
import RoomChat from "./components/RoomChat";
import Stack from "@mui/material/Stack";
import Game from "./components/game/Game";
import ArrowCircleLeftRoundedIcon from "@mui/icons-material/ArrowCircleLeftRounded";
import Fade from "@mui/material/Fade";
import RoomInfo from "./components/RoomInfo";

type RoomType = {
  roomName: string;
  joinRoom: (roomName: string) => void;
};

const Room = ({ roomName, joinRoom }: RoomType) => {
  const backToLobby = () => {
    joinRoom("lobby");
  };

  return (
    <Box
      className="room"
      component="section"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        width: { xs: "100%", lg: "70%" },
        pt: 5,
        mx: { xs: 1, lg: 0 },
      }}
    >
      <Button
        onClick={backToLobby}
        color="secondary"
        variant="contained"
        size="large"
        sx={{
          width: "max-content",
          ml: { xs: 2, lg: 0 },
        }}
        startIcon={<ArrowCircleLeftRoundedIcon />}
      >
        Leave Room
      </Button>
      <Fade in>
        <Box
          className="game"
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            width: "100%",
            p: { xs: 0, lg: 5 },
          }}
        >
          <RoomInfo roomName={roomName} />
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              flexDirection: { xs: "column", lg: "row" },
              mt: 2,
            }}
          >
            <Game gameName={roomName} />
            <Fade in>
              <Stack
                className="room-chat"
                direction="column"
                sx={{
                  display: "flex",
                  backgroundColor: "background.paper",
                  borderRadius: 1,
                  boxShadow: 3,
                  height: "100%",
                  width: { xs: "100%", lg: "40%" },
                  mx: { xs: 0, lg: 5 },
                  mt: 1,
                }}
              >
                <UserListPopover roomName={roomName} />
                <RoomChat roomName={roomName} />
              </Stack>
            </Fade>
          </Box>
          {/* The socketio 'room' we use to host the game is referred to as 'game', 'games', 'gameName' etc and is named the same as the room name  */}
        </Box>
      </Fade>
    </Box>
  );
};

export default Room;
