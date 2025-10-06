import Box from "@mui/material/Box";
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
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        borderRadius: 1,
        mt: 1,
        backgroundColor: "background.deafault",
        gap: 3,
      }}
    >
      <Typography variant="body1">Room name: {roomName}</Typography>
      <Typography variant="subtitle1">Max users: 10</Typography>
      <Box sx={{ display: "flex", flexDirection: "row" }}>
        <Typography
          variant="subtitle1"
          sx={{
            mr: 1,
          }}
        >
          Users:
        </Typography>
        {usersInRoom.map((user, idx) => (
          <Typography
            variant="subtitle1"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              textTransform: "capitalize",
              maxWidth: "100px",
            }}
            key={user.name}
          >
            {usersInRoom.length === idx + 1 ? user.name : user.name + ", "}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default RoomInfo;
