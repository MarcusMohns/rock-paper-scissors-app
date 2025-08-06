import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket.ts";
import type { MessageType } from "../../types.ts";
import ChatRoom from "../../components/chatRoom/ChatRoom.tsx";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import UserList from "../../components/UserList.tsx";
import Stack from "@mui/material/Stack";

const LobbyChat = () => {
  const [lobbyChat, setLobbyChat] = useState<MessageType[]>([]);

  const onMessageSent = (message: MessageType) =>
    setLobbyChat((previous) => [...previous, message]);

  useEffect(() => {
    socket.on("chatMessage", onMessageSent);
    return () => {
      socket.off("chatMessage", onMessageSent);
    };
  }, []);

  return (
    <Box
      className="chat"
      sx={{
        display: "flex",
        flexDirection: "row",
        width: { md: "50%" },
        height: "100%",
        p: 2,
        borderRadius: 2,
        bgcolor: "background.paper",
        boxShadow: 1,
      }}
    >
      <Stack direction="column" sx={{ flexGrow: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Chat
        </Typography>
        <ChatRoom chat={lobbyChat} roomName="lobby" />
      </Stack>
      <UserList roomName="lobby" />
    </Box>
  );
};

export default LobbyChat;
