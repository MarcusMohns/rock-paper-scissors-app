import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";

import { useState, useEffect } from "react";
import { socket } from "./socketio/socket";
import { ConnectionManager } from "./socketio/components/ConnectionManager";
import { ConnectionState } from "./socketio/components/ConnectionState";

import { v4 as uuidv4 } from "uuid";
import Lobby from "./lobby/Lobby";
import { UserContext } from "./Context";
import type { UserType } from "./types";
import Navbar from "./navbar/Navbar.tsx";
import { Container, Box } from "@mui/material";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [user, setUser] = useState<UserType>({
    name: "unnamed",
    id: uuidv4(),
    socketId: socket.id,
  });

  useEffect(() => {
    const onConnect = () => {
      setIsConnected(true);
    };

    const onDisconnect = () => setIsConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, []);

  return (
    <UserContext value={user}>
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <Box className="App">
          <Navbar user={user} />
          <Container maxWidth="xl" sx={{ mt: 2 }}>
            {/* <ConnectionState isConnected={isConnected} /> */}
            {/* <ConnectionManager /> */}
            {/* <MyForm /> */}
            <Lobby />
          </Container>
        </Box>
      </ThemeProvider>
    </UserContext>
  );
}
