import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type {
  GameType,
  PlayersResponseType,
  GameStateType,
  GameStateResponseType,
} from "../../../types";
import Players from "./components/Players";
import { gamesSocket, socket } from "../../../socketio/socket";
import { useEffect, useState, useCallback, useContext, memo } from "react";
import { UserContext } from "../../../Context";
import JoinOrLeaveButton from "./components/joinOrLeaveGameButton/JoinOrLeaveGameButton";
import initialGame from "./store";
import ActionButtons from "./components/ActionButtons";
import { handleResetGame } from "./gameSocketHandlers";
import Gameplay from "./components/gameplay/Gameplay";
import CombatLog from "./components/gameplay/components/CombatLog";
type GameProps = {
  gameName: string;
};

const Game = ({ gameName }: GameProps) => {
  const { user, handleSetUser } = useContext(UserContext);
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

  const handleRoundEndForSpectators = useCallback(
    (gameState: GameStateType) => {
      // Spectators aren't in socketIOs game 'room' so they will be served the latest game state manually on roundEnd.
      if (inGame) return;
      setGame((prevGame) => ({
        ...prevGame,
        state: gameState,
      }));
    },
    [inGame]
  );

  const handleSetGame = useCallback((game: GameType) => {
    setGame(game);
  }, []);

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    setGame((prevGame) => ({
      ...prevGame,
      state: gameState,
    }));
  }, []);

  const concede = useCallback(() => {
    // Give up - update stats update the gameState and emit it to other the player
    if (!game || !game.players.player1 || !game.players.player2) {
      console.error("Game not found");
      return;
    }
    const winner =
      game.players.player1.id === user.id
        ? // Determine the winner as the one who didn't concede
          game.players.player2
        : game.players.player1;

    const concededGameState = {
      ...game.state,
      status: "finished",
      winner,
      combatLog: [
        ...game.state.combatLog,
        `${user.name} gave up. ${winner.name} won!`,
      ],
    };

    handleSetUser({
      // Update user stats
      ...user,
      stats: {
        ...user.stats,
        losses: user.stats.losses + 1,
        rating: user.stats.rating - 25,
      },
    });

    gamesSocket.emit(
      "concede",
      gameName,
      concededGameState,
      (response: GameStateResponseType) => {
        if (response.status === "ok" && response.gameState) {
          handleSetGameState(response.gameState);
        } else {
          console.error(response.status);
        }
      }
    );
  }, [gameName, game, user, handleSetUser, handleSetGameState]);

  const onOpponentConcede = useCallback(
    (gameState: GameStateType) => {
      // Update user stats when opponent gives up
      handleSetGameState(gameState);
      const stats = {
        ...user.stats,
        wins: user.stats.wins + 1,
        rating: user.stats.rating + 25,
      };
      handleSetUser({ ...user, stats });
    },
    [user, handleSetUser, handleSetGameState]
  );

  const handleGameLeft = useCallback(() => {
    // Only update players on leave so we can still see results post game.
    updatePlayers();
  }, [updatePlayers]);

  const handleGameJoined = useCallback(() => {
    handleResetGame(gameName);
  }, [gameName]);

  useEffect(() => {
    // Connect to the game socket & fetch players when the component mounts
    gamesSocket.emit("connected", user);
    updatePlayers();
  }, [user, updatePlayers]);

  useEffect(() => {
    // Checks if the user is in the game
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
    gamesSocket.on("opponentConceded", onOpponentConcede);
    socket.on("roundEndedForSpectators", handleRoundEndForSpectators);

    return () => {
      socket.off("gameJoined", handleGameJoined);
      socket.off("gameLeft", handleGameLeft);
      socket.off("gameReset", handleSetGame);
      gamesSocket.off("opponentConceded", onOpponentConcede);
      socket.off("roundEndedForSpectators", handleRoundEndForSpectators);
    };
  }, [
    handleGameJoined,
    handleGameLeft,
    handleSetGame,
    handleRoundEndForSpectators,
    onOpponentConcede,
  ]);

  return (
    <Box
      className="game"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        height: "100%",
        minHeight: { xs: "100vh", lg: "80vh" },
        backgroundColor: "background.paper",
        boxShadow: 3,
        borderRadius: 1,
      }}
    >
      <Stack
        className="buttons"
        direction="row"
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          flexWrap: "wrap",
          p: 1,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
        gap={1}
      >
        <ActionButtons
          gameName={gameName}
          inGame={inGame}
          gameStatus={game.state.status}
          concede={concede}
        />
        <CombatLog log={game.state.combatLog} />
        <JoinOrLeaveButton
          gameName={gameName}
          inGame={inGame}
          gameStatus={game.state.status}
          concede={concede}
        />
      </Stack>
      <Box
        className="players-and-board"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          flexGrow: 1,
        }}
      >
        <Players players={game.players} winner={game.state.winner} />
        <Gameplay
          gameName={gameName}
          inGame={inGame}
          players={game.players}
          gameState={game.state}
          handleSetGameState={handleSetGameState}
          previousRound={game.state.history[game.state.history.length - 1]}
          rounds={game.state.rounds}
          isPlayer1={
            game.players.player1 && game.players.player1.id === user.id
              ? true
              : false
          }
        />
      </Box>
    </Box>
  );
};

export default memo(Game);
