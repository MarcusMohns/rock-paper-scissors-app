import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";

import { useState, useEffect } from "react";
import { socket } from "./socketio/socket";
import { ConnectionManager } from "./socketio/components/ConnectionManager";
import { ConnectionState } from "./socketio/components/ConnectionState";
import Typography from "@mui/material/Typography";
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
  });

  useEffect(() => {
    const onConnect = () => {
      // Onconnect set the user preferably from
      // localstorage - also set user when we edit the name
      // socket.emit("setUser", user);
      setIsConnected(true);
      socket.emit("connected", user);
    };

    const onDisconnect = () => setIsConnected(false);

    const handleSetUser = (userData: UserType) =>
      console.log("User set:", userData);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("setUser", handleSetUser);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("setUser", handleSetUser);
    };
  }, [user]);

  if (!isConnected) {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Typography variant="h4">Connecting...</Typography>
      </Box>
    );
  }

  return (
    <UserContext value={user}>
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <Box className="App">
          <Navbar user={user} />
          <Container component="main" maxWidth={false}>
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
