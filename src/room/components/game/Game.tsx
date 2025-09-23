import Box from "@mui/material/Box";
import type {
  GameType,
  PlayersResponseType,
  GameStateType,
} from "../../../types";
import Players from "./components/Players";
import { gamesSocket, socket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext } from "react";
import { UserContext } from "../../../Context";
import JoinOrLeaveButton from "./components/joinOrLeaveGameButton/JoinOrLeaveGameButton";
import initialGame from "./store";
import Controls from "./components/controls/Controls";
import { handleResetGame } from "./gameSocketHandlers";
import Gameplay from "./components/gameplay/Gameplay";
import CombatLog from "./components/gameplay/components/CombatLog";
import MoveDisplay from "./components/gameplay/components/moveDisplay/MoveDisplay";

type GameProps = {
  gameName: string;
};

const Game = ({ gameName }: GameProps) => {
  const user = useContext(UserContext);
  const [game, setGame] = useState({ ...initialGame(3) });
  const [inGame, setInGame] = useState(false);

  const updatePlayers = useCallback(() => {
    gamesSocket.emit(
      "fetchPlayers",
      gameName,
      (response: PlayersResponseType) => {
        if (response.status === "ok") {
          setGame((prevGame) => ({
            ...prevGame,
            players: response.players,
          }));
        } else {
          console.error(response.status);
        }
      }
    );
  }, [gameName]);

  const handleSetGame = useCallback((game: GameType) => {
    setGame(game);
  }, []);

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    setGame((prevGame) => ({
      ...prevGame,
      state: gameState,
    }));
  }, []);

  const handleGameLeft = useCallback(() => {
    handleResetGame(gameName);
  }, [gameName]);

  const handleGameJoined = useCallback(() => {
    handleResetGame(gameName);
  }, [gameName]);

  useEffect(() => {
    // Connect to the game socket & fetch players when the component mounts
    gamesSocket.emit("connected", user);
    updatePlayers();
  }, [user, updatePlayers]);

  useEffect(() => {
    setInGame(
      (game.players.player1
        ? game.players.player1 && game.players.player1.id === user.id
        : false) ||
        (game.players.player2
          ? game.players.player2 && game.players.player2.id === user.id
          : false)
    );
  }, [game, user]);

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
        gap: 2,
      }}
    >
      <JoinOrLeaveButton
        gameName={gameName}
        inGame={inGame}
        gameStatus={game.state.status}
      />
      <Players players={game.players} winner={game.state.winner} />
      {game.state.status === "finished" && (
        <MoveDisplay
          round={game.state.history[game.state.history.length - 1]}
        />
      )}
      {game.state.status === "playing" && (
        <Gameplay
          gameName={gameName}
          inGame={inGame}
          players={game.players}
          gameState={game.state}
          handleSetGameState={handleSetGameState}
        />
      )}
      <CombatLog log={game.state.combatLog} />
      <Controls
        gameName={gameName}
        inGame={inGame}
        gameStatus={game.state.status}
      />
    </Box>
  );
};

export default Game;
