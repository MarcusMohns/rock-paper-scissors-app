import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { darkTheme, lightTheme } from "./themes.ts";
import InfoBar from "./InfoBar.tsx";
import { useState, useEffect, useCallback, useMemo } from "react";
import { gamesSocket, socket } from "./socketio/socket";
import Lobby from "./lobby/Lobby";
import MainMenu from "./MainMenu.tsx";
import { UserContext } from "./Context";
import type { UserType, RoomResponseType } from "./types";
import Navbar from "./navbar/Navbar.tsx";
import Footer from "./Footer.tsx";
import Box from "@mui/material/Box";
import { defaultUser } from "./store.ts";
import Room from "./room/Room.tsx";
import Fade from "@mui/material/Fade";

export default function App() {
  const [isConnected, setIsConnected] = useState<boolean>(socket.connected);
  const [user, setUser] = useState<UserType>({ ...defaultUser });
  const [inRoom, setInRoom] = useState<string>("lobby");
  const [inMenu, setInMenu] = useState(true);

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => {
      localStorage.setItem("user", JSON.stringify(response));
      setUser(response);
    });
  }, []);

  const joinRoom = useCallback((roomName: string) => {
    socket.emit("joinRoom", roomName, (response: RoomResponseType) => {
      setInRoom(response.roomName);
    });
    gamesSocket.emit("leaveAllGames", roomName);
  }, []);

  const joinLobby = useCallback(async () => {
    joinRoom("lobby");
    setInMenu(false);
  }, [joinRoom]);

  const handleSetInRoom = useCallback((roomName: string) => {
    setInRoom(roomName);
  }, []);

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

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [user]);

  useEffect(() => {
    // Sometimes socketIO doesn't emit the connect event to client (page reload, history navigation)
    if (socket.connected && !isConnected) {
      // Check if socket is actually connected and if isConnected is false,
      // if it is, none of the onConnect operations have been called so do it here
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        setUser(response);
      });
    }
  }, [isConnected, user]);

  const room = <Room roomName={inRoom} joinRoom={joinRoom} />;
  const lobby = (
    <Fade in timeout={500}>
      <Box sx={{ width: { xs: "100%", md: "80%" } }}>
        <Lobby
          handleSetInRoom={handleSetInRoom}
          handleOpenMenu={handleOpenMenu}
        />
      </Box>
    </Fade>
  );

  const contextValue = useMemo(
    () => ({
      user,
      handleSetUser,
    }),
    [user, handleSetUser]
  );

  return (
    <UserContext value={contextValue}>
      <ThemeProvider
        theme={user.themePreference === "light" ? lightTheme : darkTheme}
      >
        <CssBaseline />
        {!isConnected && <InfoBar />}
        <Box
          component="main"
          id="main"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minHeight: "100vh",
            width: "100%",
            overflow: "hidden",
            backgroundImage:
              user.themePreference === "light"
                ? "url(images/flat-mountains.svg)"
                : "url(images/confetti-doodles.svg)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Navbar />
          {inMenu ? (
            <MainMenu joinLobby={joinLobby} isConnected={isConnected} />
          ) : inRoom === "lobby" ? (
            lobby
          ) : (
            room
          )}
          <Footer />
        </Box>
      </ThemeProvider>
    </UserContext>
  );
}
