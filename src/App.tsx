import { useState, useEffect } from "react";
import { socket } from "./socketio/socket";
import { ConnectionManager } from "./socketio/components/ConnectionManager";
import { ConnectionState } from "./socketio/components/ConnectionState";
import { MyForm } from "./socketio/components/MyForm";
import { Events } from "./socketio/components/Events";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [fooEvents, setFooEvents] = useState<string[]>([]);

  useEffect(() => {
    const onMessageSent = (value: string) =>
      setFooEvents((previous) => [...previous, value]);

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
    <div className="App">
      <h1>Socket.IO Client</h1>
      <ConnectionState isConnected={isConnected} />
      <ConnectionManager />
      <Events events={fooEvents} />
      <MyForm />
    </div>
  );
}
