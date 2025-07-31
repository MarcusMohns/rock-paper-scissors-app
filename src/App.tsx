import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";

import { useState, useEffect, useCallback } from "react";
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
    socketId: "0",
    color: "secondary.dark",
    themePreference: "light",
  });

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => setUser(response));
  }, []);

  useEffect(() => {
    const onConnect = () => {
      // Onconnect set the user preferably from
      // localstorage - also set user when we edit the name
      // socket.emit("setUser", user);
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        setUser(response);
      });
    };

    const onDisconnect = () => setIsConnected(false);

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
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
      <ThemeProvider
        theme={user.themePreference === "light" ? lightTheme : darkTheme}
      >
        <CssBaseline />
        <Box className="App">
          <Navbar user={user} handleSetUser={handleSetUser} />
          <Container
            component="main"
            maxWidth={"xl"}
            sx={{ backgroundColor: "background.default", mt: 5 }}
          >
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
