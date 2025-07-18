import type { LobbyType } from "../types";
import { useContext } from "react";
import { socket } from "../socketio/socket";
import { useState, useEffect } from "react";
import { UserContext } from "../Context";
const Lobby = () => {
  const user = useContext(UserContext);

  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

  const createRoom = () => {
    // TODO Make it so they can name it whatever they want but check if the name is already taken
    socket.emit("createRoom", `${socket.id}'s Room`);
  };

  const joinRoom = (roomName: string) => {
    console.log(roomName);
    socket.emit("joinRoom", roomName);
  };

  const onUpdateLobby = (updatedLobby: LobbyType) => {
    console.log("Lobby updated:", updatedLobby);
    setLobby(updatedLobby);
  };

  useEffect(() => {
    socket.on("updateLobby", onUpdateLobby);
    return () => {
      socket.off("updateLobby", onUpdateLobby);
    };
  }, []);

  return (
    <div>
      <h2>Lobby</h2>
      <p>Welcome to the lobby! Here you can join or create a game.</p>
      <h3>Rooms:</h3>
      <button onClick={createRoom}>Create Room</button>
      {lobby.rooms.map((room) => (
        <div key={room.name}>
          <h3>{room.name}</h3>
          <p>Players: {room.users.length}/2</p>
          <div>
            <h4>Users</h4>
            {room.users.map((users) => (
              <span key={users}>{users}, </span>
            ))}
          </div>
          <button onClick={() => joinRoom(room.name)}>Join</button>
        </div>
      ))}
    </div>
  );
};

export default Lobby;
