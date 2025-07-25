import type { RoomsType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";

const Rooms = ({ lobby, joinRoom, createRoom }: RoomsType) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {lobby.rooms.map((room) => (
        <Box
          key={room.name}
          sx={{
            p: 2,
            borderRadius: 2,
            backgroundColor: "background.paper",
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
                  avatar={
                    <Avatar sx={{ bgcolor: "secondary.dark" }}>
                      {user.name[0]}
                    </Avatar>
                  }
                  label={user.name}
                  key={user.name}
                />
              ))}
            </Stack>
          </Box>
          <Button
            onClick={() => joinRoom(room.name)}
            color="primary"
            variant="contained"
            sx={{
              mt: 2,
            }}
          >
            Join
          </Button>
        </Box>
      ))}
      <Button
        onClick={createRoom}
        color="primary"
        variant="contained"
        sx={{ mt: "auto" }}
        size="large"
      >
        Create Room
      </Button>
    </Box>
  );
};

export default Rooms;
