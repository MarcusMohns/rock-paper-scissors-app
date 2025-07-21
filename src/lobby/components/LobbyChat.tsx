import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket.ts";
import type { MessageType } from "../../types.ts";
import ChatRoom from "../../components/chatRoom/ChatRoom.tsx";
import Box from "@mui/material/Box";

const LobbyChat = () => {
  const [lobbyChat, setLobbyChat] = useState<MessageType[]>([]);

  const onMessageSent = (message: MessageType) =>
    setLobbyChat((previous) => [...previous, message]);

  useEffect(() => {
    socket.on("lobbyChat", onMessageSent);
    return () => {
      socket.off("lobbyChat", onMessageSent);
    };
  }, []);

  return (
    <Box sx={{ width: "100%", p: 2, border: "1px solid #ccc" }}>
      <h2>Lobby Chat</h2>
      <ChatRoom chat={lobbyChat} room="lobbyChat" />
    </Box>
  );
};

export default LobbyChat;
