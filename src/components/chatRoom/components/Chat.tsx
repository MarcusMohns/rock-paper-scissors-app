import type { MessageType } from "../../../types.ts";
import List from "@mui/material/List";

import Message from "./Message.tsx";
const Chat = ({ chat }: { chat: MessageType[] }) => {
  return (
    <List
      sx={{
        minHeight: { xs: "50vh", sm: "30vh" },
        overflow: "auto",
        maxHeight: "50vh",
        mb: 3,
      }}
    >
      {chat.map((chatMessage, index) => (
        <Message chatMessage={chatMessage} key={index} />
      ))}
    </List>
  );
};

export default Chat;
