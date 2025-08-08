import UserList from "../../components/UserList";
import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket";
import type { UserType } from "../../types";
import { useCallback } from "react";
const RoomUserList = ({ room }: { room: string }) => {
  const [usersInRoom, setUsersInRoom] = useState<UserType[]>([]);

  const onRoomJoined = useCallback(() => {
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
    socket.on("roomJoined", onRoomJoined);
    socket.on("roomLeft", onRoomJoined);
    socket.on("updateUser", onUpdateUser);
    return () => {
      socket.off("roomJoined", onRoomJoined);
      socket.off("roomLeft", onRoomJoined);
      socket.off("updateUser", onUpdateUser);
    };
  }, [room, onRoomJoined, onUpdateUser, usersInRoom, setUsersInRoom]);

  useEffect(() => {
    onRoomJoined();
  }, [onRoomJoined]);

  return <UserList usersState={usersInRoom} />;
};

export default RoomUserList;
