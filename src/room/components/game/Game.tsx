import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type {
  PlayersType,
  // GameStateResponseType,
  GameType,
} from "../../../types";
import Players from "./components/Players";
import { gamesSocket, socket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext } from "react";
import { UserContext } from "../../../Context";
import JoinOrLeaveButton from "./components/joinOrLeaveGameButton/JoinOrLeaveGameButton";
import CombatText from "./components/CombatText";
import initialGame from "./store";
import StartGameButton from "./components/startGameButton/StartGameButton";
import Controls from "./components/controls/Controls";
import { handleStartGame, handleResetGame } from "./gameSocketHandlers";

type GameProps = {
  gameName: string;
};

const Game = ({ gameName }: GameProps) => {
  const user = useContext(UserContext);

  const [game, setGame] = useState(initialGame(3));
  const isPlaying =
    user.id === game.players.player1?.id ||
    user.id === game.players.player2?.id;

  const updatePlayers = useCallback(() => {
    gamesSocket.emit(
      "fetchPlayersInGame",
      gameName,
      (response: PlayersType) => {
        setGame((prev) => ({ ...prev, players: response }));
      }
    );
  }, [gameName]);

  const handleSetGame = useCallback((game: GameType) => {
    setGame(game);
  }, []);

  const handleGameLeft = useCallback(() => {
    updatePlayers();
    handleResetGame(gameName);
  }, [updatePlayers, gameName]);

  const handleGameJoined = useCallback(() => {
    updatePlayers();
    handleResetGame(gameName);
  }, [updatePlayers, gameName]);

  useEffect(() => {
    // Connect to the game socket & fetch players when the component mounts
    gamesSocket.emit("connected", user);
    updatePlayers();
  }, [user, updatePlayers]);

  useEffect(() => {
    // Updates state whenever a user joins/leaves
    socket.on("gameJoined", handleGameJoined);
    socket.on("gameLeft", handleGameLeft);
    socket.on("gameReset", handleSetGame);
    socket.on("gameStarted", handleSetGame);
    socket.on("gameLost", handleSetGame);

    return () => {
      socket.off("gameJoined", handleGameJoined);
      socket.off("gameLeft", handleGameLeft);
      socket.off("gameReset", handleSetGame);
      socket.off("gameStarted", handleSetGame);
      socket.off("gameLost", handleSetGame);
    };
  }, [handleGameJoined, handleGameLeft, handleSetGame]);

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
      {/* // Make this prettier */}
      {game.state.winner ? (
        game.state.winner === "draw" ? (
          <div>Draw</div>
        ) : (
          <div>{game.state.winner.name} WON!</div>
        )
      ) : null}

      <JoinOrLeaveButton
        inGame={isPlaying && game.state.status === "playing"}
        gameName={gameName}
        user={user}
        players={game.players}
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
        <Players players={game.players} />
      </Stack>
      <CombatText />
      {game.state.status === "waiting" && isPlaying && (
        <StartGameButton
          gameName={gameName}
          handleStartGame={handleStartGame}
        />
      )}
      <Controls
        display={isPlaying && game.state.status === "playing"}
        gameName={gameName}
      />
    </Box>
  );
};

export default Game;
