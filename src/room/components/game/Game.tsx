import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { GameType, PlayersResponseType } from "../../../types";
import Players from "./components/Players";
import { gamesSocket, socket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext } from "react";
import { UserContext } from "../../../Context";
import JoinOrLeaveButton from "./components/joinOrLeaveGameButton/JoinOrLeaveGameButton";
import CombatLog from "./components/CombatLog";
import initialGame from "./store";
import Controls from "./components/controls/Controls";
import { handleResetGame } from "./gameSocketHandlers";
import Gameplay from "./components/gameplay/Gameplay";

type GameProps = {
  gameName: string;
};

const Game = ({ gameName }: GameProps) => {
  const user = useContext(UserContext);
  const [game, setGame] = useState(initialGame(3));

  const inGame =
    // check if user is in the game
    (game.players.player1
      ? game.players.player1 && game.players.player1.id === user.id
      : false) ||
    (game.players.player2
      ? game.players.player2 && game.players.player2.id === user.id
      : false);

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
      <Stack
        direction="row"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Players players={game.players} winner={game.state.winner} />
      </Stack>
      {/*TODO move combatlog into gameplay */}
      <CombatLog log={game.state.combatLog} />
      <Gameplay
        gameName={gameName}
        inGame={inGame}
        gameStatus={game.state.status}
        display={inGame && game.state.status === "playing"}
      />
      <Controls
        gameName={gameName}
        inGame={inGame}
        gameStatus={game.state.status}
      />
    </Box>
  );
};

export default Game;
