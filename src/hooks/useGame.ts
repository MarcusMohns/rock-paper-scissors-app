import { useCallback, useState, useEffect, useContext } from "react";
import { useError } from "./useError";
import type {
  GameStateType,
  PlayersResponseType,
  GameType,
  SetSocketDataResponse,
} from "../types";
import { socket } from "../socketio/socket";
import initialGame from "../room/components/game/store";
import { gamesSocket } from "../socketio/socket";
import { UserContext } from "../Context";
import { concede } from "../gameLogic";

type Props = {
  gameName: string;
  inGame: boolean;
};
// Todo clean up move to store

export const useGame = ({ gameName, inGame }: Props) => {
  const { user, handleSetUser, updateGameStats } = useContext(UserContext);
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

  const handleConcede = useCallback(() => {
    concede(
      gameName,
      user,
      game,
      handleSetUser,
      handleSetGameState,
      handleSetError
    );
  }, [gameName, game, user, handleSetUser, handleSetGameState, handleSetError]);

  const onOpponentConcede = useCallback(
    (gameState: GameStateType) => {
      // Update user stats when opponent gives up
      handleSetGameState(gameState);
      updateGameStats("win");
    },
    [updateGameStats, handleSetGameState]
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
    handleConcede,
    handleSetGameState,
  };
};
