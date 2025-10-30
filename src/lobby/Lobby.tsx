import LobbyChat from "./components/lobbyChat/LobbyChat";
import Box from "@mui/material/Box";
import LobbyRoomList from "./components/lobbyRoomList/LobbyRoomList";
import { socket } from "../socketio/socket";
import { useState, useEffect, useCallback } from "react";
import type { UserType, RoomType } from "../types";
import Button from "@mui/material/Button";
import ArrowCircleLeftRoundedIcon from "@mui/icons-material/ArrowCircleLeftRounded";
import Fade from "@mui/material/Fade";

type LobbyProps = {
  handleSetInRoom: (roomName: string) => void;
  handleOpenMenu: () => void;
};

const Lobby = ({ handleSetInRoom, handleOpenMenu }: LobbyProps) => {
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
    // Called when a user's profile is updated
    (updatedUser: UserType) => {
      // Update User List
      const updatedUsersState = usersInLobby.map((u) =>
        u.id === updatedUser.id ? updatedUser : u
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
    <Fade in timeout={600}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          width: { xs: "100%", lg: "80%" },
          pt: 5,
          mx: { xs: 1, lg: 0 },
        }}
        className="lobby"
        component="section"
      >
        <Button
          onClick={handleOpenMenu}
          color="secondary"
          variant="contained"
          size="large"
          sx={{
            width: "max-content",
          }}
          startIcon={<ArrowCircleLeftRoundedIcon />}
        >
          Back to Menu
        </Button>
        <Box
          className="lobby-content"
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            width: "100%",
            justifyContent: "center",
            mt: 8,
            gap: { xs: 2, lg: 20 },
          }}
        >
          <LobbyRoomList rooms={rooms} handleSetInRoom={handleSetInRoom} />
          <LobbyChat usersInLobby={usersInLobby} />
        </Box>
      </Box>
    </Fade>
  );
};

export default Lobby;
