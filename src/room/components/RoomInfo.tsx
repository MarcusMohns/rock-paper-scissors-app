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
        alignItems: "flex-start",
        justifyContent: "flex-start",
        borderRadius: 1,
        mt: 1,
        backgroundColor: "background.default",
        width: { xs: "max-content", xl: "min-content" },
      }}
    >
      <ListItem sx={{ width: "max-content" }}>
        <Typography variant="body1"> Room name: {roomName}</Typography>
      </ListItem>
      <ListItem sx={{ width: "max-content" }}>
        <Typography variant="subtitle2">Max users: 10</Typography>
      </ListItem>
      <ListItem
        sx={{
          justifyContent: "flex-start",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Typography variant="subtitle2">Users:</Typography>
        {usersInRoom.map((user, idx) => (
          <Typography
            variant="subtitle2"
            sx={{
              ml: 0.5,
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "100px",
            }}
            key={user.name}
          >
            {usersInRoom.length === idx + 1 ? user.name : user.name + ", "}
          </Typography>
        ))}
      </ListItem>
      <ListItem></ListItem>
    </List>
  );
};

export default RoomInfo;
