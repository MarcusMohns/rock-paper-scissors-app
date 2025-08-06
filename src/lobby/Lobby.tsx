import type { LobbyType } from "../types";
import { socket } from "../socketio/socket";
import { useState, useEffect } from "react";
import LobbyChat from "./components/LobbyChat";
import RoomCardList from "./components/RoomCardList";
import Box from "@mui/material/Box";

type LobbyProps = {
  joinRoom: (roomName: string) => void;
  createRoom: (roomName: string) => void;
};

const Lobby = ({ joinRoom, createRoom }: LobbyProps) => {
  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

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
