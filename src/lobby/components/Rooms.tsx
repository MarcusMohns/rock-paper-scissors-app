import type { RoomsType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Room from "./Room";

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
        boxShadow: 1,
      }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Rooms
        </Typography>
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
      <Box>
        {lobby.rooms.length === 0 && (
          <Typography>No rooms available</Typography>
        )}
        {lobby.rooms.map((room) => (
          // add animation when rendered
          <Room key={room.name} joinRoom={joinRoom} room={room} />
        ))}
      </Box>
    </Box>
  );
};

export default Rooms;
