import type { MessageType } from "../../../types.ts";
import List from "@mui/material/List";
import { TransitionGroup } from "react-transition-group";
import Grow from "@mui/material/Grow";
import Box from "@mui/material/Box";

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
      <TransitionGroup>
        {chat.map((chatMessage, index) => (
          <Grow in>
            <Box sx={{ width: "100%" }}>
              <Message chatMessage={chatMessage} key={index} />
            </Box>
          </Grow>
        ))}
      </TransitionGroup>
    </List>
  );
};

export default Chat;
