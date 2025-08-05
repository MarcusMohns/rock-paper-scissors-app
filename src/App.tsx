import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";

import { useState, useEffect, useCallback } from "react";
import { socket } from "./socketio/socket";

import Typography from "@mui/material/Typography";
import { v4 as uuidv4 } from "uuid";
import Lobby from "./lobby/Lobby";
import { UserContext } from "./Context";
import type { UserType } from "./types";
import Navbar from "./navbar/Navbar.tsx";
import Footer from "./Footer.tsx";
import { Container, Box } from "@mui/material";

export default function App() {
  const storedUser = localStorage.getItem("user");
  const defaultUser =
    storedUser === null
      ? {
          name: "unnamed",
          id: uuidv4(),
          socketId: "0",
          color: "red",
          themePreference: "light",
        }
      : JSON.parse(storedUser);

  const [isConnected, setIsConnected] = useState(socket.connected);
  const [user, setUser] = useState<UserType>(defaultUser);

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => {
      setUser(response);
      localStorage.setItem("user", JSON.stringify(response));
    });
  }, []);

  useEffect(() => {
    const onConnect = () => {
      // this emit should check if user is connected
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
        <>
          <Navbar user={user} handleSetUser={handleSetUser} />
          <Container
            component="main"
            maxWidth={false}
            sx={{ mt: 5, backgroundColor: "background.default" }}
          >
            {/* <ConnectionState isConnected={isConnected} /> */}
            {/* <ConnectionManager /> */}
            {/* <MyForm /> */}
            <Lobby />
          </Container>
          <Footer />
        </>
      </ThemeProvider>
    </UserContext>
  );
}
