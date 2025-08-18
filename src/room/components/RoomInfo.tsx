import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import type { UserType } from "../../types";
const RoomInfo = ({
  roomName,
  usersInRoom,
}: {
  roomName: string;
  usersInRoom: UserType[];
}) => {
  return (
    <List
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        borderRadius: 1,
        mt: 1,
        backgroundColor: "background.default",
        width: "max-content",
      }}
    >
      <ListItem>
        <Typography variant="subtitle2"> Room name: {roomName}</Typography>
      </ListItem>
      <ListItem>
        <Typography variant="subtitle2">Players:</Typography>
        <Typography variant="subtitle2"> {usersInRoom.length}/2 </Typography>
      </ListItem>
    </List>
  );
};

export default RoomInfo;
