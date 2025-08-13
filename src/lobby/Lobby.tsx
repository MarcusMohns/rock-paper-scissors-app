import LobbyChat from "./components/LobbyChat";
import Box from "@mui/material/Box";
import LobbyRoomList from "./components/LobbyRoomList";
import { socket } from "../socketio/socket";
import { useState, useEffect, useCallback } from "react";
import type { UserType, RoomType } from "../types";
import { Button } from "@mui/material";
import ArrowCircleLeftRoundedIcon from "@mui/icons-material/ArrowCircleLeftRounded";
type LobbyProps = {
  joinRoom: (roomName: string) => void;
  createRoom: (roomName: string) => void;
  handleOpenMenu: () => void;
};

const Lobby = ({ joinRoom, createRoom, handleOpenMenu }: LobbyProps) => {
  const [rooms, setRooms] = useState<RoomType[]>([]);
  const [usersInLobby, setUsersInLobby] = useState<UserType[]>([]);

  const updateUserAndRoomList = useCallback(() => {
    socket.emit("fetchRoomsInLobby", (response: RoomType[]) => {
      setRooms(response);
    });
    socket.emit("fetchUsersInRoom", "lobby", (response: UserType[]) => {
      setUsersInLobby(response);
    });
  }, []);

  const onUpdateUser = useCallback(
    (updatedUser: UserType) => {
      // Update User List
      const updatedUsersState = usersInLobby.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      );
      setUsersInLobby(updatedUsersState);

      // Update Room List
      const updatedRoomsState = rooms.map((room) => ({
        ...room,
        users: room.users.map((user) =>
          user.id === updatedUser.id ? updatedUser : user
        ),
      }));
      setRooms(updatedRoomsState);
    },

    [usersInLobby, rooms]
  );

  useEffect(() => {
    // Updates states whenever a user joins/leaves or changes their profile 'live'
    socket.on("roomJoined", updateUserAndRoomList);
    socket.on("roomLeft", updateUserAndRoomList);
    socket.on("updateUser", onUpdateUser);
    return () => {
      socket.off("roomJoined", updateUserAndRoomList);
      socket.off("roomLeft", updateUserAndRoomList);
      socket.off("updateUser", onUpdateUser);
    };
  }, [onUpdateUser, updateUserAndRoomList]);

  useEffect(() => {
    // Update states on page load
    updateUserAndRoomList();
  }, [updateUserAndRoomList]);

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", height: "100%" }}
      className="lobby"
      component="section"
    >
      <Button
        onClick={handleOpenMenu}
        color="info"
        variant="outlined"
        size="large"
        sx={{
          width: "max-content",
        }}
        startIcon={<ArrowCircleLeftRoundedIcon />}
      >
        Back to Menu
      </Button>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          width: "100%",
          justifyContent: "center",
          p: { xs: 0 },
          mt: 8,
          gap: { xs: 2, lg: 20 },
          backgroundImage: "url('images/pattern.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <LobbyRoomList
          rooms={rooms}
          joinRoom={joinRoom}
          createRoom={createRoom}
        />
        <LobbyChat usersInLobby={usersInLobby} />
      </Box>
    </Box>
  );
};

export default Lobby;
