import type { RoomType, ErrorType } from "../../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import { TransitionGroup } from "react-transition-group";
import Grow from "@mui/material/Grow";
import { useCallback, useState } from "react";
import { socket } from "../../../socketio/socket";
import type { RoomResponseType } from "../../../types";
import TimedErrorMsg from "../../../components/TimedErrorMsg";
import Stack from "@mui/material/Stack";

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

  const handleSetError = useCallback((error: ErrorType) => {
    setError(error);
  }, []);

  const joinRoom = useCallback(
    (roomName: string) => {
      socket.emit("joinRoom", roomName, (response: RoomResponseType) => {
        if (response.status === "ok") {
          handleSetInRoom(roomName);
        } else {
          setError({ status: true, message: response.status });
        }
      });
    },
    [handleSetInRoom]
  );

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
        <Typography variant="subtitle2">Max users: 10</Typography>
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
                key={user.socketId}
              />
            </Grow>
          ))}
        </TransitionGroup>
      </Box>
      <Stack
        direction={"row"}
        sx={{
          width: "100%",
          height: "max-content",
          alignItems: "center",
          mt: 2,
        }}
        gap={2}
      >
        <Button
          onClick={() => joinRoom(room.name)}
          color="success"
          variant="contained"
          endIcon={<PlayCircleFilledIcon />}
        >
          Join
        </Button>
        <TimedErrorMsg
          message={error.message}
          status={error.status}
          timer={2000}
          handleSetError={handleSetError}
        />
      </Stack>
    </Box>
  );
};

export default LobbyRoom;
