import UserList from "../../components/UserList";
import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket";
import type { UserType } from "../../types";
import { useCallback } from "react";
import Box from "@mui/material/Box";
const RoomUserList = ({ room }: { room: string }) => {
  const [usersInRoom, setUsersInRoom] = useState<UserType[]>([]);

  const updateUserList = useCallback(() => {
    socket.emit("fetchUsersInRoom", room, (response: UserType[]) => {
      setUsersInRoom(response);
    });
  }, [room, setUsersInRoom]);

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
    <Box sx={{ backgroundColor: "background.paper", borderRadius: 2 }}>
      <UserList usersState={usersInRoom} />
    </Box>
  );
};

export default RoomUserList;
