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
        minWidth: { xs: "100%", md: "30%" },
        height: "100%",
        minHeight: "70vh",
        p: 2,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "background.paper",
        gap: 2,
      }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
        <Typography variant="h5">Rooms</Typography>
        <Button
          onClick={createRoom}
          color="secondary"
          variant="contained"
          sx={{ mt: "auto", ml: "auto", width: "max-content" }}
          size="large"
        >
          Create Room
        </Button>
      </Stack>
      {lobby.rooms.map((room) => (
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
                  avatar={
                    <Avatar sx={{ bgcolor: user.color }}>{user.name[0]}</Avatar>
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
          >
            Join
          </Button>
        </Box>
      ))}
    </Box>
  );
};

export default Rooms;
