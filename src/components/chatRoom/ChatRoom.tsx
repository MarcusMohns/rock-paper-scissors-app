import ChatForm from "./components/ChatForm.tsx";
import Chat from "./components/Chat.tsx";
import type { MessageType } from "../../types.ts";
import Box from "@mui/material/Box";
import Typeography from "@mui/material/Typography";

const ChatRoom = ({ chat, room }: { chat: MessageType[]; room: string }) => {
  return (
    <Box component="section" sx={{ p: 2, border: "1px dashed grey" }}>
      <Typeography variant="h5">Chat Room</Typeography>
      <Chat chat={chat} />
      <ChatForm room={room} />
    </Box>
  );
};

export default ChatRoom;
