import { useState, useEffect } from "react";
import { socket } from "./socketio/socket";
import { ConnectionManager } from "./socketio/components/ConnectionManager";
import { ConnectionState } from "./socketio/components/ConnectionState";
import { MyForm } from "./socketio/components/MyForm";
import { Events } from "./socketio/components/Events";
import { v4 as uuidv4 } from "uuid";
import Lobby from "./lobby/Lobby";
import { UserContext } from "./Context";
import type { UserType } from "./types";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [user, setUser] = useState<UserType>({
    name: "unnamed",
    id: uuidv4(),
  });

  console.log(user);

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
    <UserContext value={user}>
      <div className="App">
        <h1>Socket.IO Client</h1>
        <h2>Username: {user.name}</h2>
        <ConnectionState isConnected={isConnected} />
        <ConnectionManager />
        <Events chat={mainChat} />
        <MyForm />

        <Lobby />
      </div>
    </UserContext>
  );
}
