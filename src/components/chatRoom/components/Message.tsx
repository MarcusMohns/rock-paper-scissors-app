import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import type { MessageType } from "../../../types";

const Message = ({ chatMessage }: { chatMessage: MessageType }) => {
  return (
    <ListItem
      sx={{
        bgcolor: "primary.main",
        borderRadius: 3,
        my: 1,
      }}
    >
      <ListItemIcon>
        <Avatar sx={{ bgcolor: chatMessage.user.color, color: "inherit" }}>
          {chatMessage.user.name[0]}
        </Avatar>
      </ListItemIcon>
      <ListItemText
        primary={
          <Typography variant="body2">
            {chatMessage.user.name} -{" "}
            <span style={{ fontSize: "0.8em" }}>
              {" "}
              {new Date().toLocaleTimeString(navigator.language, {
                weekday: "short",
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              })}
            </span>
          </Typography>
        }
        secondary={
          <Typography variant="body1">{chatMessage.message}</Typography>
        }
      />
    </ListItem>
  );
};

export default Message;
