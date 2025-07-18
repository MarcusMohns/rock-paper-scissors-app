import { useState, useEffect } from "react";
import { socket } from "./socketio/socket";
import { ConnectionManager } from "./socketio/components/ConnectionManager";
import { ConnectionState } from "./socketio/components/ConnectionState";
import { MyForm } from "./socketio/components/MyForm";
import { Events } from "./socketio/components/Events";
import { v4 as uuidv4 } from "uuid";
import Lobby from "./lobby/Lobby";
import { UserContext } from "./Context";
// import type { LobbyType } from "./types";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [userName, setUserName] = useState<string>(uuidv4());

  const [mainChat, setMainChat] = useState<string[]>([]);

  useEffect(() => {
    const onMessageSent = (value: string) =>
      setMainChat((previous) => [...previous, value]);

    const onConnect = () => setIsConnected(true);

    const onDisconnect = () => setIsConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("chatMessage", onMessageSent);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("chatMessage", onMessageSent);
    };
  }, []);

  return (
    <UserContext value={userName}>
      <div className="App">
        <h1>Socket.IO Client</h1>
        <h2>Username: {userName}</h2>
        <ConnectionState isConnected={isConnected} />
        <ConnectionManager />
        <Events chat={mainChat} />
        <MyForm />

        <Lobby />
      </div>
    </UserContext>
  );
}
