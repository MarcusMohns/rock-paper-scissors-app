import React, { useState, useEffect } from "react";
import { socket } from "./socketio/socket";
import { ConnectionManager } from "./socketio/components/ConnectionManager";
import { ConnectionState } from "./socketio/components/ConnectionState";
import { MyForm } from "./socketio/components/MyForm";
import { Events } from "./socketio/components/Events";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [fooEvents, setFooEvents] = useState<string[]>([]);

  useEffect(() => {
    function onFooEvent(value: string) {
      setFooEvents((previous) => [...previous, value]);
    }

    function onConnect() {
      setIsConnected(true);
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("foo", onFooEvent);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("foo", onFooEvent);
    };
  }, []);

  return (
    <div className="App">
      <h1>Socket.IO Client</h1>
      <ConnectionState isConnected={isConnected} />
      {/* <Events events={fooEvents} /> */}
      <ConnectionManager />
      <MyForm />
    </div>
  );
}
