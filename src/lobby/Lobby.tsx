import type { LobbyType } from "../types";
import { socket } from "../socketio/socket";
import { useState, useEffect } from "react";
const Lobby = () => {
  const [lobby, setLobby] = useState<LobbyType>({
    rooms: [],
  });

  const createRoom = () => {
    socket.emit("createRoom", { name: `Room ${lobby.rooms.length + 1}` });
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
        <div>
          <p>Players: {room.users.length}/2</p>
          <p>Gamerrs: {room.users}/2</p>
          <p>{room.name}</p>
          <button>Join</button>
        </div>
      ))}
    </div>
  );
};

export default Lobby;
