import Box from "@mui/material/Box";
import RoomChat from "./components/RoomChat.tsx";
import RoomUserList from "./components/RoomUserList.tsx";
import { Button } from "@mui/material";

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
        p: { xs: 0, sm: 2, md: 5 },
        gap: { xs: 2, lg: 20 },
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
        <RoomChat roomName={roomName} />
        <RoomUserList room={roomName} />
      </Box>
    </Box>
  );
};

export default Room;
