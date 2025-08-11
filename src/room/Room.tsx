import Box from "@mui/material/Box";
import RoomChat from "./components/RoomChat.tsx";
import RoomUserList from "./components/RoomUserList.tsx";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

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
      className="lobby"
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        justifyContent: "center",
      }}
    >
      <Button
        onClick={backToLobby}
        color="info"
        variant="outlined"
        sx={{
          width: "max-content",
        }}
      >
        Back to Lobby
      </Button>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <h1>{roomName}</h1>
        <Stack direction="row">
          <Box sx={{ width: "200px", height: "200px", backgroundColor: "red" }}>
            Game
          </Box>
          <RoomChat roomName={roomName} />
        </Stack>
        <RoomUserList room={roomName} />
      </Box>
    </Box>
  );
};

export default Room;
