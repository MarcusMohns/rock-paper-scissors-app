import Box from "@mui/material/Box";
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
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "flex-start",
        alignItems: "center",
        mt: { xs: 0, sm: 1 },
        px: { xs: 0, sm: 2 },
        gap: { xs: 0, sm: 3 },
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography variant="overline">Room name: {roomName}</Typography>
      <Typography variant="overline">Max users: 10</Typography>
      <Box sx={{ display: "flex", flexDirection: "row" }}>
        <Typography
          variant="overline"
          sx={{
            mr: { xs: 0, sm: 1 },
          }}
        >
          Users:
        </Typography>
        {usersInRoom.map((user, idx) => (
          <Typography
            variant="overline"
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
