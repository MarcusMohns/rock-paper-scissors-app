import ChatRoom from "../../components/chatRoom/ChatRoom";
import { useState, useEffect } from "react";
import type { MessageType } from "../../types";
import { socket } from "../../socketio/socket";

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

  return <ChatRoom chat={roomChat} roomName={roomName} />;
};

export default RoomChat;
