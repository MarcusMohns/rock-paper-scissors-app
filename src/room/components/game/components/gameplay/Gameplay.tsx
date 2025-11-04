import Box from "@mui/material/Box";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type {
  GameStateType,
  RoundType,
  PlayersType,
  RoundHistoryType,
  GameStateResponseType,
} from "../../../../../types";
import Countdown from "./components/Countdown";
import { gamesSocket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import { endRound, submitChoice, gameResults } from "./gameLogic";
import MoveDisplay from "./components/moveDisplay/MoveDisplay";
import PlayerResult from "./components/playerResult/PlayerResult";
import StartGameButton from "./components/startGameButton/StartGameButton";
import UserAvatar from "../../../../../components/UserAvatar";
import GameFinishedAlert from "./components/gameFinishedAlert/GameFinishedAlert";
import Zoom from "@mui/material/Zoom";
import Fade from "@mui/material/Fade";
import { Typography } from "@mui/material";

type GameplayProps = {
  gameName: string;
  inGame: boolean;
  players: PlayersType;
  gameState: GameStateType;
  handleSetGameState: (gameState: GameStateType) => void;
  previousRound: RoundHistoryType;
  rounds: RoundType[];
};
const Gameplay = ({
  gameName,
  inGame,
  players,
  gameState,
  previousRound,
  handleSetGameState,
  rounds,
}: GameplayProps) => {
  const { user, handleSetUser } = useContext(UserContext);
  const [showIngameCountdown, setShowIngameCountdown] =
    useState<boolean>(false);
  const [playersReady, setPlayersReady] = useState<{
    player1: boolean;
    player2: boolean;
  }>({
    player1: false,
    player2: false,
  });
  const IS_FIRST_ROUND = gameState.history.length === 0;
  const isPlayer1 =
    players.player1 && user.id === players.player1.id ? true : false;
  const { player1, player2 } = gameResults({ rounds, players });

  const handleGameOver = useCallback(
    (gameState: GameStateType) => {
      if (!gameState.winner) return null;
      const gameResult =
        gameState.winner === "draw"
          ? "draw"
          : gameState.winner.id === user.id
          ? "win"
          : "loss";
      handleSetUser({
        ...user,
        stats: {
          ...user.stats,
          rating:
            gameResult === "win"
              ? user.stats.rating + 25
              : user.stats.rating - 25,
          wins: gameResult === "win" ? user.stats.wins + 1 : user.stats.wins,
          losses:
            gameResult === "loss" ? user.stats.losses + 1 : user.stats.losses,
          draws:
            gameResult === "draw" ? user.stats.draws + 1 : user.stats.draws,
        },
      });
    },
    [handleSetUser, user]
  );

  const onOpponentChoice = useCallback(
    (rounds: RoundType[]) => {
      handleSetGameState({ ...gameState, rounds: rounds });
    },
    [gameState, handleSetGameState]
  );

  const handleShowIngameCountdown = useCallback((bool: boolean) => {
    setShowIngameCountdown(bool);
  }, []);

  const handleSetPlayerReady = useCallback(() => {
    setPlayersReady((prevPlayersReady) =>
      isPlayer1
        ? { ...prevPlayersReady, player1: true }
        : { ...prevPlayersReady, player2: true }
    );
  }, [isPlayer1]);

  const onOpponentReady = useCallback(() => {
    setPlayersReady((prevPlayersReady) =>
      isPlayer1
        ? { ...prevPlayersReady, player2: true }
        : { ...prevPlayersReady, player1: true }
    );
  }, [isPlayer1]);

  const handleStartGame = (gameName: string) => {
    // This is called at the end of the game starting countdown for both users
    gamesSocket.emit(
      "startGame",
      gameName,
      user,
      (response: GameStateResponseType) => {
        if (response.status === "ok" && response.gameState) {
          handleSetGameState(response.gameState);
          // Ready up this players local state
          handleSetPlayerReady();
        } else {
          console.error(response.status);
          // error handling
        }
      }
    );
  };

  const handleEndRound = useCallback(() => {
    // This is called at the end of countdown
    endRound({
      gameName,
      players,
      gameState,
      handleShowIngameCountdown,
      handleSetGameState,
      handleGameOver,
      handleSetPlayerReady,
    });
  }, [
    gameName,
    players,
    gameState,
    handleShowIngameCountdown,
    handleSetGameState,
    handleGameOver,
    handleSetPlayerReady,
  ]);

  const handleSubmitChoice = useCallback(
    (selected: string | null) => {
      // This is called when a player makes a choice
      submitChoice({
        gameState,
        gameName,
        selected,
        user,
        handleSetGameState,
      });
    },
    [gameState, gameName, user, handleSetGameState]
  );

  useEffect(() => {
    if (playersReady.player1 && playersReady.player2) {
      // If both players ready for the next stage - start the countdown & reset playersReady
      if (IS_FIRST_ROUND) {
        setShowIngameCountdown(true);
      } else {
        setTimeout(() => setShowIngameCountdown(true), 3000);
      }
      setPlayersReady({ player1: false, player2: false });
    }
  }, [playersReady, IS_FIRST_ROUND, setShowIngameCountdown]);
  useEffect(() => {
    // Make sure to reset the countdown when game is finished or reset
    if (gameState.status === "finished" || gameState.status === "waiting") {
      setShowIngameCountdown(false);
    }
  }, [showIngameCountdown, gameState.status]);

  useEffect(() => {
    gamesSocket.on("opponentChoice", onOpponentChoice);
    gamesSocket.on("opponentReady", onOpponentReady);
    return () => {
      gamesSocket.off("opponentChoice", onOpponentChoice);
      gamesSocket.off("opponentReady", onOpponentReady);
    };
  }, [onOpponentChoice, onOpponentReady]);

  return (
    <Box
      className="gameplay"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        mt: 3,
      }}
    >
      <Fade in timeout={1500}>
        <Box
          className="gameplay-container"
          sx={{
            display: "flex",
            flexDirection: isPlayer1 ? "column-reverse" : "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "200px",
            width: "100%",
            borderRadius: 2,
          }}
        >
          <PlayerResult
            elementIndex={1}
            isPlayer1={isPlayer1}
            playerName={players.player1 ? players.player1.name : false}
            playerMoves={player1.moves}
            playerScore={player1.score}
            roundQty={rounds.length}
          />
          <Box
            className="gameplay-board"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              minHeight: "400px",
              width: "100%",
            }}
          >
            {inGame ? (
              // Player in game
              <>
                {gameState.status === "finished" && (
                  <GameFinishedAlert
                    gameState={gameState}
                    userId={user.id}
                    userRating={user.stats.rating}
                  />
                )}
                {!showIngameCountdown && gameState.status === "waiting" && (
                  // If game hasnt started and there's no countdown
                  <StartGameButton
                    handleStartGame={handleStartGame}
                    gameName={gameName}
                  />
                )}

                {showIngameCountdown && gameState.status === "playing" ? (
                  <Countdown handleEndRound={handleEndRound} />
                ) : (
                  previousRound && (
                    // Main bit of the gameplay - show both players moves at the end of countdown
                    <MoveDisplay
                      round={previousRound}
                      players={players}
                      isPlayer1={isPlayer1}
                    />
                  )
                )}
              </>
            ) : (
              // Spectator
              <>
                {gameState.status === "waiting" && (
                  <Zoom in>
                    <Typography>Waiting for game to start...</Typography>
                  </Zoom>
                )}
                {gameState.status === "playing" && (
                  <Zoom in>
                    <Typography>Game is in progress!</Typography>
                  </Zoom>
                )}
              </>
            )}
            {gameState.status === "finished" && previousRound === undefined && (
              <Zoom in>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  Game has ended
                  {gameState.winner && gameState.winner !== "draw" ? (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "primary.main",
                          gap: 1,
                          p: 1,
                          borderRadius: 4,
                        }}
                      >
                        <UserAvatar user={gameState.winner} size={40} />
                        <Box
                          sx={{
                            maxWidth: "230px",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {gameState.winner.name}
                        </Box>
                      </Box>
                      won!
                    </Box>
                  ) : (
                    "in a draw"
                  )}
                </Box>
              </Zoom>
            )}
          </Box>
          <PlayerResult
            elementIndex={2}
            isPlayer1={isPlayer1}
            playerName={players.player2 ? players.player2.name : false}
            playerMoves={player2.moves}
            playerScore={player2.score}
            roundQty={rounds.length}
          />
        </Box>
      </Fade>
      <RockPaperScissorsToggle
        display={inGame && gameState.status === "playing"}
        handleSubmitChoice={handleSubmitChoice}
        history={gameState.history}
      />
    </Box>
  );
};

export default Gameplay;
