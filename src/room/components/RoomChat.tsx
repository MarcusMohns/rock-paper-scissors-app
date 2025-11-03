import ChatRoom from "../../components/chatRoom/ChatRoom";
import Box from "@mui/material/Box";
import { useChat } from "../../hooks/useChat";

const RoomChat = ({ roomName }: { roomName: string }) => {
  const { chat } = useChat();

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
      <ChatRoom chat={chat} roomName={roomName} />
    </Box>
  );
};

export default RoomChat;
