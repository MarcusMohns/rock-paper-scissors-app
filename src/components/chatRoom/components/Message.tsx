import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import type { MessageType } from "../../../types";
import UserAvatar from "../../UserAvatar";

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
        <UserAvatar user={chatMessage.user} />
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
