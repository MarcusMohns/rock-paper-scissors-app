import type { LobbyType } from "../types";
import { socket } from "../socketio/socket";
import { useState, useEffect, useCallback } from "react";
import LobbyChat from "./components/LobbyChat";
import Rooms from "./components/Rooms";
import Box from "@mui/material/Box";

const Lobby = () => {
  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

  // const createRoom = () => {
  //   // TODO Make it so they can name it whatever they want but check if the name is already taken
  //   socket.emit("createRoom", `${socket.id}'s Room`);
  //   // What we ewmit is the name and check if the name is already taken .. hopefully we can return something useful form the server
  // };

  const createRoom = useCallback(() => {
    socket.emit("createRoom", `${socket.id}'s Room`);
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
      <h2>Lobby</h2>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        <Rooms lobby={lobby} joinRoom={joinRoom} createRoom={createRoom} />
        <LobbyChat />
      </Box>
    </Box>
  );
};

export default Lobby;
