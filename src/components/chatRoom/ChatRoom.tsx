import ChatInput from "./components/ChatInput.tsx";
import Chat from "./components/Chat.tsx";
import type { MessageType } from "../../types.ts";
import Box from "@mui/material/Box";

const ChatRoom = ({
  chat,
  roomName,
}: {
  chat: MessageType[];
  roomName: string;
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        height: "100%",
      }}
    >
      <Chat chat={chat} />
      <ChatInput roomName={roomName} />
    </Box>
  );
};

export default ChatRoom;
