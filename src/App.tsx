import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";
import InfoBar from "./InfoBar.tsx";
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
import Fade from "@mui/material/Fade";

export default function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [user, setUser] = useState<UserType>(defaultUser);
  const [inRoom, setInRoom] = useState<string>("lobby");
  const [inMenu, setInMenu] = useState(true);

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => {
      localStorage.setItem("user", JSON.stringify(response));
      setUser(response);
    });
  }, []);

  const createRoom = useCallback((roomName: string) => {
    if (!roomName) return;
    // Add better error handling
    socket.emit("createRoom", roomName, (response: string) => {
      setInRoom(response);
    });
  }, []);

  const joinRoom = useCallback((roomName: string) => {
    socket.emit("joinRoom", roomName, (response: string) => {
      setInRoom(response);
    });
  }, []);

  const handleMenuJoinLobby = useCallback(async () => {
    joinRoom("lobby");
    setInMenu(false);
  }, [joinRoom]);

  const handleOpenMenu = useCallback(() => {
    setInMenu(true);
  }, []);

  useEffect(() => {
    const onConnect = () => {
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        setUser(response);
      });
    };

    const onDisconnect = () => {
      setIsConnected(false);
      setInMenu(true);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [user]);

  const mainMenu = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        mt: 5,
        minHeight: "100vh",
        grow: 1,
      }}
    >
      <Typography variant="h4">Menu!</Typography>
      <Button
        onClick={handleMenuJoinLobby}
        color="info"
        variant="contained"
        sx={{
          width: "max-content",
        }}
      >
        Start
      </Button>
    </Box>
  );

  const room = <Room roomName={inRoom} joinRoom={joinRoom} />;

  const lobby = (
    <Fade in timeout={500}>
      <Box sx={{ width: "100%" }}>
        <Lobby
          createRoom={createRoom}
          joinRoom={joinRoom}
          handleOpenMenu={handleOpenMenu}
        />
      </Box>
    </Fade>
  );

  return (
    <UserContext value={user}>
      <ThemeProvider
        theme={user.themePreference === "light" ? lightTheme : darkTheme}
      >
        <CssBaseline />
        <InfoBar isConnected={isConnected} />
        <Navbar user={user} handleSetUser={handleSetUser} />
        <Container
          component="main"
          maxWidth={false}
          sx={{ mt: 5, backgroundColor: "background.default" }}
        >
          {inMenu ? mainMenu : inRoom === "lobby" ? lobby : room}
        </Container>
        <Footer />
      </ThemeProvider>
    </UserContext>
  );
}
