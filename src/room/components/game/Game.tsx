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
import ActionButtons from "./components/ActionButtons";
import { handleResetGame } from "./gameSocketHandlers";
import Gameplay from "./components/gameplay/Gameplay";
import CombatLog from "./components/gameplay/components/CombatLog";
import MoveDisplay from "./components/gameplay/components/moveDisplay/MoveDisplay";
import Stack from "@mui/material/Stack";
import StartGameButton from "./components/startGameButton/StartGameButton";
import ResultsDisplay from "./components/resultsDisplay/ResultsDisplay";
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
        width: "100%",
        height: "100%",
        minHeight: { xs: "100vh", lg: "80vh" },
        borderRadius: 2,
        backgroundColor: "background.paper",
      }}
    >
      <Stack
        direction="row"
        sx={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          p: 1,
          mb: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
        gap={2}
      >
        <ActionButtons
          gameName={gameName}
          inGame={inGame}
          gameStatus={game.state.status}
        />
        <CombatLog log={game.state.combatLog} />
        <JoinOrLeaveButton
          gameName={gameName}
          inGame={inGame}
          gameStatus={game.state.status}
        />
      </Stack>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          flexGrow: 1,
          p: 5,
        }}
      >
        <Players players={game.players} winner={game.state.winner} />
        <ResultsDisplay players={game.players} rounds={game.state.rounds} />
        {game.state.status === "finished" && (
          <MoveDisplay
            round={game.state.history[game.state.history.length - 1]}
            players={game.players}
          />
        )}
        <Box>
          {game.state.status === "playing" && (
            <Gameplay
              gameName={gameName}
              inGame={inGame}
              players={game.players}
              gameState={game.state}
              handleSetGameState={handleSetGameState}
            />
          )}
        </Box>
      </Box>

      <StartGameButton
        display={inGame && game.state.status === "waiting"}
        gameName={gameName}
      />
    </Box>
  );
};

export default Game;
