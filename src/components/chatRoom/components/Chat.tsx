import type { MessageType } from "../../../types.ts";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import { ListItemIcon } from "@mui/material";
import Typography from "@mui/material/Typography";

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
        <ListItem
          sx={{
            bgcolor: "primary.light",
            borderRadius: 3,
            my: 1,
          }}
          key={index}
        >
          <ListItemIcon>
            <Avatar sx={{ bgcolor: "secondary.main" }}>
              {chatMessage.username[0]}
            </Avatar>
          </ListItemIcon>
          <ListItemText
            primary={
              <Typography variant="body2" color="textPrimary">
                {chatMessage.username} -{" "}
                <span style={{ fontSize: "0.8em", color: "#666" }}>
                  {chatMessage.date}
                </span>
              </Typography>
            }
            secondary={
              <Typography variant="body1" color="textPrimary">
                {chatMessage.message}
              </Typography>
            }
          />
        </ListItem>
      ))}
    </List>
  );
};

export default Chat;
