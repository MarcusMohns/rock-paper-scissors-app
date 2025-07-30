import type { LobbyType } from "../types";
import { socket } from "../socketio/socket";
import { useState, useEffect, useCallback, useContext } from "react";
import LobbyChat from "./components/LobbyChat";
import Rooms from "./components/Rooms";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import UserList from "../components/UserList";
import { UserContext } from "../Context";

const Lobby = () => {
  const user = useContext(UserContext);
  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

  const createRoom = useCallback(() => {
    socket.emit("createRoom", `${user.name}s room`);
    // TODO Check if room exists
  }, [user]);

  const joinRoom = useCallback((roomName: string) => {
    socket.emit("joinRoom", roomName);
  }, []);

  const onUpdateLobby = (updatedLobby: LobbyType) => {
    setLobby(updatedLobby);
  };

  useEffect(() => {
    socket.on("updateLobby", onUpdateLobby);
    return () => {
      socket.off("updateLobby", onUpdateLobby);
    };
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "row", p: 3, gap: 2 }}>
      <Typography variant="h4">Lobby</Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          width: "100%",
          gap: 2,
        }}
      >
        <Rooms lobby={lobby} joinRoom={joinRoom} createRoom={createRoom} />
        <LobbyChat />
      </Box>
      <UserList roomName="lobby" />
    </Box>
  );
};

export default Lobby;
