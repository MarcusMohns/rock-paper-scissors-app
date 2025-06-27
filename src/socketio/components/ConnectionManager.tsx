import { socket } from "../socket";

export function ConnectionManager() {
  function connect() {
    socket.connect();
    console.log("Connecting to the server...");
  }

  function disconnect() {
    socket.disconnect();
    console.log("Disconnecting from the server...");
  }

  return (
    <>
      <button onClick={connect}>Connect</button>
      <button onClick={disconnect}>Disconnect</button>
    </>
  );
}
