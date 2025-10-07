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
import RoomInfo from "./components/RoomInfo";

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
        width: { xs: "100%", md: "80%" },
        height: "100%",
        pt: 5,
        justifyContent: "center",
      }}
    >
      <Button
        onClick={backToLobby}
        color="secondary"
        variant="contained"
        size="large"
        sx={{
          width: "max-content",
          ml: { xs: 2, lg: 0 },
        }}
        startIcon={<ArrowCircleLeftRoundedIcon />}
      >
        Leave Room
      </Button>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: 2,
          height: "100%",
          py: 3,
        }}
      >
        <Grow in>
          <Box
            className="game"
            sx={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
              width: "100%",
            }}
          >
            <RoomInfo usersInRoom={usersInRoom} roomName={roomName} />
            <Game gameName={roomName} />
            {/* The socketio 'room' we use to host the game is referred to as 'game', 'games', 'gameName' etc and is named the same as the room name  */}
          </Box>
        </Grow>
        <Fade in>
          <Stack
            className="room-chat"
            direction="column"
            sx={{
              width: { xs: "100%", lg: "50%" },
              height: "100%",
              display: "flex",
              backgroundColor: "background.paper",
              boxShadow: 3,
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
