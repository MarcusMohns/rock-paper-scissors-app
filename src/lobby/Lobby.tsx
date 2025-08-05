import type { LobbyType } from "../types";
import { socket } from "../socketio/socket";
import { useState, useEffect, useCallback, useContext } from "react";
import LobbyChat from "./components/LobbyChat";
import RoomCardList from "./components/RoomCardList";
import Box from "@mui/material/Box";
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
    <Box
      className="lobby"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: "100%",
        justifyContent: "center",
        p: { xs: 0, sm: 2, md: 5 },
        gap: { xs: 2, lg: 20 },
        backgroundImage: "url('images/pattern.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <RoomCardList lobby={lobby} joinRoom={joinRoom} createRoom={createRoom} />
      <LobbyChat />
    </Box>
  );
};

export default Lobby;
