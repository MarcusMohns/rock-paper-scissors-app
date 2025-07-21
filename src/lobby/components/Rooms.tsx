import type { RoomsType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const Rooms = ({ lobby, joinRoom, createRoom }: RoomsType) => {
  return (
    <Box sx={{ p: 2, border: "1px dashed grey" }}>
      <h3>Rooms:</h3>
      {lobby.rooms.map((room) => (
        <Box key={room.name}>
          <h3>{room.name}</h3>
          <p>Players: {room.users.length}/2</p>
          <Box>
            <h4>Users</h4>
            {room.users.map((users) => (
              <span key={users}>{users}, </span>
            ))}
          </Box>
          <button onClick={() => joinRoom(room.name)}>Join</button>
        </Box>
      ))}
      <Button onClick={createRoom} variant="contained">
        Create Room
      </Button>
    </Box>
  );
};

export default Rooms;
