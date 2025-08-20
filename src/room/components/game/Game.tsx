import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { PlayersResponseType, PlayersType } from "../../../types";
import Players from "./components/Players";
import { gamesSocket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext } from "react";
import { UserContext } from "../../../Context";

type GameProps = {
  roomName: string;
};

const Game = ({ roomName }: GameProps) => {
  const user = useContext(UserContext);

  // const [gameState, setGameState] = useState(null);
  const [players, setPlayers] = useState<PlayersType>({
    player1: null,
    player2: null,
  });

  const createOrJoinGame = useCallback(() => {
    gamesSocket.emit(
      "createOrJoinGame",
      roomName,
      (response: PlayersResponseType) => {
        if (response.status === "ok") {
          setPlayers(response.players);
        } else {
          // handleError(response.status);
          console.error(response.status, "repsonse sbad");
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
    gamesSocket.emit("connected", user);
  }, [user]);

  useEffect(() => {
    console.log("uh oh");
    updatePlayers();
    // Updates state whenever a user joins/leaves or changes their profile 'live'
    gamesSocket.on("gameJoined", updatePlayers);
    gamesSocket.on("gameLeft", updatePlayers);
    return () => {
      gamesSocket.off("gameJoined", updatePlayers);
      gamesSocket.off("gameLeft", updatePlayers);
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
        <Players players={players} createOrJoinGame={createOrJoinGame} />
      </Stack>
    </Box>
  );
};

export default Game;
