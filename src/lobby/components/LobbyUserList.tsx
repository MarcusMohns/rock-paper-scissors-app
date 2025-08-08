import UserList from "../../components/UserList";

import type { UserType } from "../../types";

const LobbyUserList = ({ usersInLobby }: { usersInLobby: UserType[] }) => {
  return <UserList usersState={usersInLobby} />;
};

export default LobbyUserList;
