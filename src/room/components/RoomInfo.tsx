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
      <ListItem sx={{ gap: 1 }}>
        <Typography variant="body1"> Room name: {roomName}</Typography>
      </ListItem>
      <ListItem>
        <Typography variant="subtitle2">Max users: 10</Typography>
      </ListItem>
      <ListItem>
        <Typography variant="subtitle2">Users:</Typography>
        {usersInRoom.map((user, idx) => (
          <Typography variant="subtitle2" sx={{ ml: 0.5 }} key={user.name}>
            {usersInRoom.length === idx + 1 ? user.name : user.name + ", "}
          </Typography>
        ))}
      </ListItem>
      <ListItem></ListItem>
    </List>
  );
};

export default RoomInfo;
