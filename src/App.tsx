import { useState, useCallback, useMemo } from "react";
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
import type { RoomResponseType } from "./types";
import { useUser } from "./hooks/useUser.ts";

export default function App() {
  const [inRoom, setInRoom] = useState<string>("mainMenu");
  const { user, handleSetUser, isConnected, updateGameStats } = useUser();

  const joinRoom = useCallback((roomName: string) => {
    socket.emit("joinRoom", roomName, (response: RoomResponseType) => {
      setInRoom(response.roomName);
    });
    gamesSocket.emit("leaveAllGames", roomName);
  }, []);

  const joinLobby = useCallback(async () => {
    joinRoom("lobby");
  }, [joinRoom]);

  const handleSetInRoom = useCallback((roomName: string) => {
    setInRoom(roomName);
  }, []);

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
          {inRoom === "mainMenu" ? (
            <MainMenu joinLobby={joinLobby} isConnected={isConnected} />
          ) : inRoom === "lobby" ? (
            <Lobby handleSetInRoom={handleSetInRoom} />
          ) : (
            <Room roomName={inRoom} joinRoom={joinRoom} />
          )}
          <Footer />
        </Box>
      </ThemeProvider>
    </UserContext>
  );
}
