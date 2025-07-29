import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket.ts";
import type { MessageType } from "../../types.ts";
import ChatRoom from "../../components/chatRoom/ChatRoom.tsx";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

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
    <Box
      sx={{
        width: { md: "50%" },
        height: "100%",
        p: 2,
        borderRadius: 2,
        backgroundColor: "background.paper",
        boxShadow: 1,
      }}
    >
      <Typography variant="h6">Chat</Typography>
      <ChatRoom chat={lobbyChat} room="lobbyChat" />
    </Box>
  );
};

export default LobbyChat;
