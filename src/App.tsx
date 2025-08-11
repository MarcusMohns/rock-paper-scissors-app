import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";

import { useState, useEffect, useCallback } from "react";
import { socket } from "./socketio/socket";
import Button from "@mui/material/Button";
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
  const [room, setRoom] = useState<string>("lobby");
  const [inMenu, setInMenu] = useState(true);

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => {
      localStorage.setItem("user", JSON.stringify(response));
      setUser(response);
    });
  }, []);

  const createRoom = useCallback((roomName: string) => {
    socket.emit("createRoom", roomName, (response: string) => {
      setRoom(response);
    });
  }, []);

  const joinRoom = useCallback((roomName: string) => {
    socket.emit("joinRoom", roomName, (response: string) => {
      setRoom(response);
    });
  }, []);

  const handleMenuJoinLobby = useCallback(() => {
    joinRoom("lobby");
    setInMenu(false);
  }, [joinRoom]);

  useEffect(() => {
    const onConnect = () => {
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        setUser(response);
      });
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [user]);

  if (!isConnected || user.socketId === "0") {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Typography variant="h4">Connecting...</Typography>
        <Box>
          Connected: {isConnected ? "true" : "false"}
          <Button color="inherit" onClick={() => socket.connect()}>
            Connect
          </Button>
        </Box>
      </Box>
    );
  }

  if (inMenu) {
    return (
      <Box sx={{ textAlign: "center", mt: 5 }}>
        <Typography variant="h4">Menu!</Typography>
        <Button onClick={handleMenuJoinLobby}>Start</Button>
      </Box>
    );
  }

  return (
    <UserContext value={user}>
      <ThemeProvider
        theme={user.themePreference === "light" ? lightTheme : darkTheme}
      >
        <CssBaseline />
        <Box>Hello there</Box>
        <Navbar user={user} handleSetUser={handleSetUser} />
        <Container
          component="main"
          maxWidth={false}
          sx={{ mt: 5, backgroundColor: "background.default" }}
        >
          {room !== "lobby" ? (
            <Room roomName={room} joinRoom={joinRoom} />
          ) : (
            <Lobby createRoom={createRoom} joinRoom={joinRoom} />
          )}
        </Container>
        <Footer />
      </ThemeProvider>
    </UserContext>
  );
}
