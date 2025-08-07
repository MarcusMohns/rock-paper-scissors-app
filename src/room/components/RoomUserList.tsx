import UserList from "../../components/UserList";
import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket";
import type { UserType } from "../../types";
const RoomUserList = ({
  initialUserState,
}: {
  initialUserState: UserType[];
}) => {
  const [usersState, setUsersState] = useState(initialUserState);
  useEffect(() => {
    socket.on("updateRoomUserList", (users: UserType[]) => {
      setUsersState(users);
    });
    return () => {
      socket.off("updateRoomUserList");
    };
  }, []);
  return <UserList usersState={usersState} />;
};

export default RoomUserList;
