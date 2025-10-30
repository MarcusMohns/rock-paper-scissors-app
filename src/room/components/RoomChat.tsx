import ChatRoom from "../../components/chatRoom/ChatRoom";
import { useState, useEffect } from "react";
import type { MessageType } from "../../types";
import { socket } from "../../socketio/socket";
import Box from "@mui/material/Box";

const RoomChat = ({ roomName }: { roomName: string }) => {
  const [roomChat, setRoomChat] = useState<MessageType[]>([]);

  const onMessageSent = (message: MessageType) =>
    setRoomChat((previous) => [...previous, message]);

  useEffect(() => {
    socket.on("chatMessage", onMessageSent);
    return () => {
      socket.off("chatMessage", onMessageSent);
    };
  }, []);

  return (
    <Box
      className="room-chat"
      sx={{
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        p: 3,
      }}
    >
      <ChatRoom chat={roomChat} roomName={roomName} />
    </Box>
  );
};

export default RoomChat;
