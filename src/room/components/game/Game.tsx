import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { PlayersType, GameStateResponseType } from "../../../types";
import Players from "./components/Players";
import { gamesSocket, socket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext } from "react";
import { UserContext } from "../../../Context";
import JoinOrLeaveButton from "./components/JoinOrLeaveGameButton";
import RockPaperScissorToggles from "./components/RockPaperScissorToggles";
import CombatText from "./components/CombatText";
import initialGameState from "./store";
import StartGameButton from "./components/startGameButton/StartGameButton";

type GameProps = {
  roomName: string;
  // TODO RENAME roomName to gameName
};

const Game = ({ roomName }: GameProps) => {
  const user = useContext(UserContext);

  const [gameState, setGameState] = useState(initialGameState(3));
  const isPlaying =
    user.id === gameState.players.player1?.id ||
    user.id === gameState.players.player2?.id;

  const updatePlayers = useCallback(() => {
    gamesSocket.emit(
      "fetchPlayersInGame",
      roomName,
      (response: PlayersType) => {
        setGameState((prev) => ({ ...prev, players: response }));
      }
    );
  }, [roomName]);

  const handleStartGame = () => {
    gamesSocket.emit(
      "startGame",
      roomName,
      (response: GameStateResponseType) => {
        if (response.status === "ok") {
          setGameState(response.gameState);
        } else {
          console.error(response.status);
          // Better error handling
        }
      }
    );
  };

  // const handleEndGame = () => {
  //   setGameState(initialGameState(3));
  // };

  // const handleResetGame = () => {
  //   setGameState(initialGameState(3));
  // };

  const handleGameLeft = useCallback(() => {
    updatePlayers();
  }, [updatePlayers]);

  const handleGameJoined = useCallback(() => {
    updatePlayers();
  }, [updatePlayers]);

  useEffect(() => {
    // Connect to the game socket & fetch players when the component mounts
    gamesSocket.emit("connected", user);
    updatePlayers();
  }, [user, updatePlayers]);

  useEffect(() => {
    // Updates state whenever a user joins/leaves or changes their profile 'live'
    socket.on("gameJoined", handleGameJoined);
    socket.on("gameLeft", handleGameLeft);

    return () => {
      socket.off("gameJoined", handleGameJoined);
      socket.off("gameLeft", handleGameLeft);
    };
  }, [handleGameJoined, handleGameLeft]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        minHeight: "70vh",
      }}
    >
      <JoinOrLeaveButton
        roomName={roomName}
        user={user}
        players={gameState.players}
      />
      <Stack
        direction="row"
        spacing={{ xs: 3, md: 10 }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Players players={gameState.players} />
      </Stack>
      <CombatText />
      {gameState.status === "waiting" && isPlaying && (
        <StartGameButton
          roomName={roomName}
          handleStartGame={handleStartGame}
        />
      )}
      <RockPaperScissorToggles
        display={isPlaying && gameState.status === "playing"}
      />
    </Box>
  );
};

export default Game;
