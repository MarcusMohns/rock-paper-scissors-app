import type { LobbyType } from "../types";
import { socket } from "../socketio/socket";
import { useState, useEffect, useCallback } from "react";
import LobbyChat from "./components/LobbyChat";
import Rooms from "./components/Rooms";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import UserList from "../components/UserList";

const Lobby = () => {
  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

  const createRoom = useCallback(() => {
    socket.emit("createRoom", "My room =)");
    // TODO Check if room exists
  }, []);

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
    <Box>
      <Typography variant="h4">Lobby</Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          width: "100%",
          justifyContent: "space-between",
          gap: 5,
          p: 2,
        }}
      >
        <UserList roomName="lobby" />
        <Rooms lobby={lobby} joinRoom={joinRoom} createRoom={createRoom} />
        <LobbyChat />
      </Box>
    </Box>
  );
};

export default Lobby;
