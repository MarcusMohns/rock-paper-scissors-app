import UserList from "../../components/UserList";
import { useState, useEffect } from "react";
import { socket } from "../../socketio/socket";
import type { UserType } from "../../types";
const LobbyUserList = () => {
  const [usersState, setUsersState] = useState<UserType[]>([]);

  useEffect(() => {
    socket.on("updateLobbyUserList", (users: UserType[]) => {
      setUsersState(users);
    });
    return () => {
      socket.off("updateLobbyUserList");
    };
  }, []);
  return <UserList usersState={usersState} />;
};

export default LobbyUserList;
