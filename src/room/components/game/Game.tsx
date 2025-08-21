import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { PlayersType } from "../../../types";
import Players from "./components/Players";
import { gamesSocket, socket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext } from "react";
import { UserContext } from "../../../Context";
import ActionButtons from "./components/ActionButtons";
import JoinOrLeaveButton from "./components/JoinOrLeaveGameButton";
type GameProps = {
  roomName: string;
};

const Game = ({ roomName }: GameProps) => {
  const user = useContext(UserContext);

  const [players, setPlayers] = useState<PlayersType>({
    player1: null,
    player2: null,
  });

  const createOrJoinGame = useCallback(() => {
    gamesSocket.emit(
      "createOrJoinGame",
      roomName,
      (response: { status: string }) => {
        if (response.status === "ok") {
          // Game created or joined successfully
          console.log("Game created or joined successfully");
        } else {
          console.error("Failed to create or join game:", response.status);
        }
      }
    );
  }, [roomName]);

  const updatePlayers = useCallback(() => {
    gamesSocket.emit(
      "fetchPlayersInGame",
      roomName,
      (response: PlayersType) => {
        setPlayers(response);
      }
    );
  }, [roomName]);

  useEffect(() => {
    // Connect to the game socket & fetch players when the component mounts
    gamesSocket.emit("connected", user);
    updatePlayers();
  }, [user, updatePlayers]);

  useEffect(() => {
    // Updates state whenever a user joins/leaves or changes their profile 'live'
    socket.on("gameJoined", updatePlayers);
    socket.on("gameLeft", updatePlayers);
    return () => {
      socket.off("gameJoined", updatePlayers);
      socket.off("gameLeft", updatePlayers);
    };
  }, [updatePlayers]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        minHeight: "50vh",
        grow: 1,
      }}
    >
      <Stack
        direction="row"
        spacing={{ xs: 3, md: 10 }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Players players={players} />
      </Stack>
      <JoinOrLeaveButton
        createOrJoinGame={createOrJoinGame}
        user={user}
        players={players}
      />
      <ActionButtons />
    </Box>
  );
};

export default Game;
