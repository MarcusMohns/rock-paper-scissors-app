import { useState, useEffect, useCallback, useMemo } from "react";
import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import { ThemeProvider } from "@mui/material/styles/";
import { darkTheme, lightTheme } from "./themes.ts";
import InfoBar from "./InfoBar.tsx";
import { gamesSocket, socket } from "./socketio/socket";
import Lobby from "./lobby/Lobby";
import MainMenu from "./MainMenu.tsx";
import { UserContext } from "./Context";
import Navbar from "./navbar/Navbar.tsx";
import Footer from "./Footer.tsx";
import Room from "./room/Room.tsx";
import type { UserType, RoomResponseType } from "./types";
import { useUser } from "./hooks/useUser.ts";

export default function App() {
  const [isConnected, setIsConnected] = useState<boolean>(socket.connected);
  const [inRoom, setInRoom] = useState<string>("lobby");
  const [inMenu, setInMenu] = useState(true);
  const { user, handleSetUser, updateGameStats } = useUser();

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
        handleSetUser(response);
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
  }, [user, handleSetUser]);

  useEffect(() => {
    // Sometimes socketIO doesn't emit the connect event to client (page reload, history navigation)
    if (socket.connected && !isConnected) {
      // Check if socket is ACTUALLY connected and if isConnected is false,
      // if it is, none of the onConnect operations have been called so do it here
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        handleSetUser(response);
      });
    }
  }, [isConnected, user, handleSetUser]);

  const contextValue = useMemo(
    () => ({
      user,
      handleSetUser,
      updateGameStats,
    }),
    [user, handleSetUser, updateGameStats]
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
          className="main"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            overflow: "hidden",
            backgroundPosition: "bottom",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            backgroundSize: "cover",
            backgroundImage:
              user.themePreference === "light"
                ? "url(images/flat-mountains.svg)"
                : "url(images/confetti-doodles.svg)",
          }}
        >
          <Navbar />
          {inMenu ? (
            <MainMenu joinLobby={joinLobby} isConnected={isConnected} />
          ) : inRoom === "lobby" ? (
            <Lobby
              handleSetInRoom={handleSetInRoom}
              handleOpenMenu={handleOpenMenu}
            />
          ) : (
            <Room roomName={inRoom} joinRoom={joinRoom} />
          )}
          <Footer />
        </Box>
      </ThemeProvider>
    </UserContext>
  );
}
