import ChatInput from "./components/ChatInput.tsx";
import Chat from "./components/Chat.tsx";
import type { MessageType } from "../../types.ts";
import Box from "@mui/material/Box";

const ChatRoom = ({ chat, room }: { chat: MessageType[]; room: string }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
      }}
    >
      <Chat chat={chat} />
      <ChatInput room={room} />
    </Box>
  );
};

export default ChatRoom;
