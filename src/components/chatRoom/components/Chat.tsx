import type { MessageType } from "../../../types.ts";
import List from "@mui/material/List";
import { TransitionGroup } from "react-transition-group";
import Grow from "@mui/material/Grow";
import Box from "@mui/material/Box";
import { useRef, useEffect } from "react";
import Message from "./Message.tsx";

const Chat = ({ chat }: { chat: MessageType[] }) => {
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [chat]);
  return (
    <List
      ref={listRef}
      sx={{
        height: "50vh",
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        overflow: "auto",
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
