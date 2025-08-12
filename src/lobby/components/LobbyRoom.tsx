import type { RoomType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";

const LobbyRoom = ({
  room,
  joinRoom,
}: {
  joinRoom: (roomName: string) => void;
  room: RoomType;
}) => {
  return (
    <Box
      key={room.name}
      sx={{
        p: 2,
        borderRadius: 2,
        backgroundColor: "primary.main",
        alignItems: "flex-start",
        display: "flex",
        flexDirection: "column",
        boxShadow: 1,
      }}
    >
      <Typography variant="h6">{room.name}</Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          p: 1,
          borderRadius: 2,
        }}
      >
        <Typography variant="subtitle1">
          Players: {room.users.length}/2
        </Typography>
        <Stack sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
          {room.users.map((user) => (
            <Chip
              variant="outlined"
              avatar={
                <Avatar
                  sx={{
                    bgcolor: user.color,
                  }}
                >
                  <Typography variant="subtitle2" color="primary.contrastText">
                    {user.name[0]}
                  </Typography>
                </Avatar>
              }
              label={user.name}
              key={user.id}
            />
          ))}
        </Stack>
      </Box>
      <Button
        onClick={() => joinRoom(room.name)}
        color="secondary"
        variant="contained"
        sx={{
          mt: 2,
        }}
        endIcon={<PlayCircleFilledIcon />}
      >
        Join
      </Button>
    </Box>
  );
};

export default LobbyRoom;
