import type { LobbyType } from "../types";
import { useContext } from "react";
import { socket } from "../socketio/socket";
import { useState, useEffect } from "react";
import { UserContext } from "../Context";
const Lobby = () => {
  const userName = useContext(UserContext);

  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

  const createRoom = () => {
    socket.emit("createRoom", `${userName}'s Room`);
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
          <p>Players: {room.users.length}/2</p>
          {/* <p>Gamerrs: {room.users}</p> */}
          <p>{room.name}</p>
          <button onClick={() => joinRoom(room.name)}>Join</button>
        </div>
      ))}
    </div>
  );
};

export default Lobby;
