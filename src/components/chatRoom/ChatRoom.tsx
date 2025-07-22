import ChatForm from "./components/ChatForm.tsx";
import Chat from "./components/Chat.tsx";
import type { MessageType } from "../../types.ts";
import Box from "@mui/material/Box";

const ChatRoom = ({ chat, room }: { chat: MessageType[]; room: string }) => {
  return (
    <Box
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Chat chat={chat} />
      <ChatForm room={room} />
    </Box>
  );
};

export default ChatRoom;
