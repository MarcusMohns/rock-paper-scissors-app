import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import UserListPopover from "./components/UserListPopover";
import RoomChat from "./components/RoomChat";
import Stack from "@mui/material/Stack";
import Game from "./components/game/Game";
import ArrowCircleLeftRoundedIcon from "@mui/icons-material/ArrowCircleLeftRounded";
import { socket } from "../socketio/socket";
import { useCallback, useEffect, useState } from "react";
import type { UserType } from "../types";
import Grow from "@mui/material/Grow";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";

type RoomType = {
  roomName: string;
  joinRoom: (roomName: string) => void;
};

const Room = ({ roomName, joinRoom }: RoomType) => {
  const [usersInRoom, setUsersInRoom] = useState<UserType[]>([]);

  const backToLobby = () => {
    joinRoom("lobby");
  };

  const updateUserList = useCallback(() => {
    socket.emit("fetchUsersInRoom", roomName, (response: UserType[]) => {
      setUsersInRoom(response);
    });
  }, [roomName, setUsersInRoom]);

  const onUpdateUser = useCallback(
    (updatedUser: UserType) => {
      // Update User List
      const updatedUsersState = usersInRoom.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      );
      setUsersInRoom(updatedUsersState);
    },
    [usersInRoom, setUsersInRoom]
  );

  useEffect(() => {
    // Updates state whenever a user joins/leaves or changes their profile 'live'
    socket.on("roomJoined", updateUserList);
    socket.on("roomLeft", updateUserList);
    socket.on("updateUser", onUpdateUser);
    return () => {
      socket.off("roomJoined", updateUserList);
      socket.off("roomLeft", updateUserList);
      socket.off("updateUser", onUpdateUser);
    };
  }, [updateUserList, onUpdateUser]);

  useEffect(() => {
    // Update states on page load
    updateUserList();
  }, [updateUserList]);

  return (
    <Box
      className="room"
      component="section"
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        justifyContent: "center",
      }}
    >
      <Button
        onClick={backToLobby}
        color="info"
        variant="outlined"
        size="large"
        sx={{
          width: "max-content",
        }}
        startIcon={<ArrowCircleLeftRoundedIcon />}
      >
        Leave Game
      </Button>
      <Typography variant="h3">
        Roomname: (room info i guess? maybe) {roomName}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Maybe Animate Grow the Game and Animate Fade In the Chat */}
        <Grow in>
          <Box sx={{ width: "100%" }}>
            <Game usersInRoom={usersInRoom} />
          </Box>
        </Grow>
        <Fade in timeout={500}>
          <Stack
            direction="column"
            sx={{
              width: { xs: "100%", md: "50%" },
              height: "100%",
              display: "flex",
              backgroundColor: "background.paper",
              borderRadius: 1,
            }}
          >
            <UserListPopover usersInRoom={usersInRoom} />
            <RoomChat roomName={roomName} />
          </Stack>
        </Fade>
      </Box>
    </Box>
  );
};

export default Room;
