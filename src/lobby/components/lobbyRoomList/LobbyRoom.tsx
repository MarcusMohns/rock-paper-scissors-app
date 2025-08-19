import type { RoomType, ErrorType } from "../../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import { TransitionGroup } from "react-transition-group";
import Grow from "@mui/material/Grow";
import { useCallback, useEffect, useState, useRef } from "react";
import { socket } from "../../../socketio/socket";
import type { RoomResponseType } from "../../../types";
import Collapse from "@mui/material/Collapse";

const LobbyRoom = ({
  room,
  handleSetInRoom,
}: {
  handleSetInRoom: (roomName: string) => void;
  room: RoomType;
}) => {
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });
  const timer = useRef<null | ReturnType<typeof setTimeout>>(null);

  const handleError = useCallback(
    (message: string) => {
      // Set Error to true for 2 seconds (time for user to read error message)
      if (!error.status) {
        // If error is not already displayed
        setError({ status: true, message });
        timer.current = setTimeout(
          () => setError({ status: false, message }),
          2000
        );
      }
    },
    [error]
  );

  const joinRoom = useCallback(
    (roomName: string) => {
      socket.emit("joinRoom", roomName, (response: RoomResponseType) => {
        if (response.status === "ok") {
          handleSetInRoom(roomName);
        } else {
          handleError(response.status);
        }
      });
    },
    [handleSetInRoom, handleError]
  );

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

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
        <TransitionGroup>
          {room.users.map((user) => (
            <Grow>
              <Chip
                variant="outlined"
                sx={{ ml: 0.5 }}
                avatar={
                  <Avatar
                    sx={{
                      bgcolor: user.color,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      color="primary.contrastText"
                    >
                      {user.name[0]}
                    </Typography>
                  </Avatar>
                }
                label={user.name}
                key={user.id}
              />
            </Grow>
          ))}
        </TransitionGroup>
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
      <Collapse in={error.status}>
        <Typography color="error" variant="subtitle2">
          {error.message}
        </Typography>
      </Collapse>
    </Box>
  );
};

export default LobbyRoom;
