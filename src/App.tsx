import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";
import InfoBar from "./InfoBar.tsx";
import { useState, useEffect, useCallback } from "react";
import { socket } from "./socketio/socket";
import Lobby from "./lobby/Lobby";
import MainMenu from "./MainMenu.tsx";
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

  const joinLobby = useCallback(async () => {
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
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    // socket.on("reconnect_failed", () => {
    //   setIsConnected(false) ;
    // }); Set Connected state to true false or pending

    //     socket.io.on("reconnect_failed", () => {
    //   // ...
    // });

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [user]);

  useEffect(() => {
    // Sometimes socketIO doesn't emit the connect event to client (page reload, history navigation)
    if (socket.connected && !isConnected) {
      // Check if socket is actually connected and if isConnected is false,
      // if it is none of the onConnect operations have been called so do it here
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        setUser(response);
      });
    }
  }, [isConnected, user]);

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
          {inMenu ? (
            <MainMenu joinLobby={joinLobby} isConnected={isConnected} />
          ) : inRoom === "lobby" ? (
            lobby
          ) : (
            room
          )}
        </Container>
        <Footer />
      </ThemeProvider>
    </UserContext>
  );
}
