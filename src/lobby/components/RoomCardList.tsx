import type { RoomsType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import RoomCard from "./RoomCard";

const RoomCardList = ({ lobby, joinRoom, createRoom }: RoomsType) => {
  return (
    <Box
      className="rooms"
      sx={{
        width: { xs: "100%", md: "50%", lg: "30%" },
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
          <RoomCard key={room.name} joinRoom={joinRoom} room={room} />
        ))}
      </Box>
    </Box>
  );
};

export default RoomCardList;
