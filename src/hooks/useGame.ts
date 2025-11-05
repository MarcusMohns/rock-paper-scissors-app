import { useCallback, useState, useEffect, useContext } from "react";
import { useError } from "./useError";
import type {
  GameStateType,
  PlayersResponseType,
  GameType,
  GameStateResponseType,
  SetSocketDataResponse,
} from "../types";
import { socket } from "../socketio/socket";
import initialGame from "../room/components/game/store";
import { gamesSocket } from "../socketio/socket";
import { UserContext } from "../Context";

type props = {
  gameName: string;
  inGame: boolean;
};

export const useGame = ({ gameName, inGame }: props) => {
  const { user, handleSetUser } = useContext(UserContext);
  const { error, handleSetError } = useError();
  const [game, setGame] = useState({ ...initialGame(3) });

  const handleSetGame = useCallback((game: GameType) => {
    setGame(game);
  }, []);

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    setGame((prevGame) => ({
      ...prevGame,
      state: gameState,
    }));
  }, []);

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
          handleSetError({ status: true, message: response.status });
        }
      }
    );
  }, [gameName, handleSetError]);

  const handleResetGame = useCallback(
    (gameName: string) => {
      gamesSocket.emit(
        "resetGame",
        gameName,
        (response: SetSocketDataResponse) => {
          if (response.status === "ok") {
            console.log("Game reset!");
          } else {
            handleSetError({ status: true, message: response.status });
          }
        }
      );
    },
    [handleSetError]
  );

  const handleGameJoined = useCallback(() => {
    handleResetGame(gameName);
  }, [gameName, handleResetGame]);

  const handleGameLeft = useCallback(() => {
    // Only update players on leave so we can still see results post game.
    updatePlayers();
  }, [updatePlayers]);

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

  const concede = useCallback(() => {
    // Give up - update stats update the gameState and emit it to other the player
    if (!game || !game.players.player1 || !game.players.player2) {
      handleSetError({ status: true, message: "Game not found" });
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
          handleSetError({ status: true, message: response.status });
        }
      }
    );
  }, [gameName, game, user, handleSetUser, handleSetGameState, handleSetError]);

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

  return {
    game,
    user,
    error,
    handleSetError,
    concede,
    handleSetGameState,
  };
};
