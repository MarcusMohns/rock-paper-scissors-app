import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";

import { useState, useEffect, useCallback } from "react";
import { socket } from "./socketio/socket";

import Typography from "@mui/material/Typography";
import Lobby from "./lobby/Lobby";
import { UserContext } from "./Context";
import type { UserType } from "./types";
import Navbar from "./navbar/Navbar.tsx";
import Footer from "./Footer.tsx";
import { Container, Box } from "@mui/material";
import { defaultUser } from "./store.ts";
import Room from "./room/Room.tsx";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [user, setUser] = useState<UserType>(defaultUser);
  const [room, setRoom] = useState("lobby");

  const handleSetUser = useCallback(
    (user: UserType) => {
      socket.emit("setUser", user, room, (response: UserType) => {
        setUser(response);
        localStorage.setItem("user", JSON.stringify(response));
      });
    },
    [room]
  );

  const createRoom = useCallback(() => {
    socket.emit("createRoom", `${user.name}'s room`, (response: string) =>
      setRoom(response)
    );
    // TODO Check if room exists
  }, [user]);

  const joinRoom = useCallback((roomName: string) => {
    socket.emit("joinRoom", roomName, (response: string) => setRoom(response));
  }, []);

  useEffect(() => {
    const onConnect = () => {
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
        <Navbar user={user} handleSetUser={handleSetUser} />
        <Container
          component="main"
          maxWidth={false}
          sx={{ mt: 5, backgroundColor: "background.default" }}
        >
          {room !== "lobby" ? (
            <Room roomName={room} />
          ) : (
            <Lobby createRoom={createRoom} joinRoom={joinRoom} />
          )}
        </Container>
        <Footer />
      </ThemeProvider>
    </UserContext>
  );
}
