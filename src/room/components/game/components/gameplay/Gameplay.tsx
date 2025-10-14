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
import Zoom from "@mui/material/Zoom";
import GameFinishedAlert from "./components/GameFinishedAlert";

type GameplayProps = {
  gameName: string;
  inGame: boolean;
  players: PlayersType;
  gameState: GameStateType;
  handleSetGameState: (gameState: GameStateType) => void;
  previousRound: RoundHistoryType;
  rounds: RoundType[];
  isPlayer1: boolean;
};
const Gameplay = ({
  gameName,
  inGame,
  players,
  gameState,
  previousRound,
  handleSetGameState,
  rounds,
  isPlayer1,
}: GameplayProps) => {
  const user = useContext(UserContext);
  const [showIngameCountdown, setShowIngameCountdown] =
    useState<boolean>(false);

  const [, setPlayersReady] = useState<{
    player1: boolean;
    player2: boolean;
  }>({
    player1: false,
    player2: false,
  });
  const { player1, player2 } = gameResults({ rounds, players });

  const handleGameOver = useCallback(() => {
    setShowIngameCountdown(false);
  }, []);

  const handleUpdateChoices = useCallback(
    (rounds: RoundType[]) => {
      handleSetGameState({ ...gameState, rounds: rounds });
    },
    [gameState, handleSetGameState]
  );

  const handleShowIngameCountdown = useCallback((bool: boolean) => {
    setShowIngameCountdown(bool);
  }, []);

  const handlePlayersReadyForNextRound = useCallback(
    (isPlayer1: boolean) => {
      setPlayersReady((prevPlayersReady) => {
        const newPlayersReady = isPlayer1
          ? { ...prevPlayersReady, player1: true }
          : { ...prevPlayersReady, player2: true };

        if (newPlayersReady.player1 && newPlayersReady.player2) {
          // If both are ready for the next round, start the countdown
          setTimeout(() => handleShowIngameCountdown(true), 3000);
        }
        return newPlayersReady;
      });
    },
    [handleShowIngameCountdown]
  );

  const handleStartGame = (gameName: string) => {
    gamesSocket.emit(
      "startGame",
      gameName,
      (response: GameStateResponseType) => {
        if (response.status === "ok" && response.gameState) {
          handleSetGameState(response.gameState);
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
      handlePlayersReadyForNextRound,
    });
  }, [
    gameName,
    players,
    gameState,
    handleShowIngameCountdown,
    handleSetGameState,
    handleGameOver,
    handlePlayersReadyForNextRound,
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
    if (gameState.status === "playing") {
      setShowIngameCountdown(true);
    } else {
      setShowIngameCountdown(false);
    }
  }, [gameState.status]);

  useEffect(() => {
    gamesSocket.on("choiceSubmitted", handleUpdateChoices);
    gamesSocket.on("readyForNextRound", handlePlayersReadyForNextRound);
    return () => {
      gamesSocket.off("choiceSubmitted", handleUpdateChoices);
      gamesSocket.off("readyForNextRound", handlePlayersReadyForNextRound);
    };
  }, [handleUpdateChoices, handlePlayersReadyForNextRound]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: { xs: "100%", xl: "70%" },
        boxShadow: { xs: 0, sm: 3 },
        mt: 3,
      }}
    >
      <Box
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
                <GameFinishedAlert gameState={gameState} />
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
                  <Box>Waiting for game to start...</Box>
                </Zoom>
              )}
              {gameState.status === "playing" && (
                <Zoom in>
                  <Box>Game is in progress!</Box>
                </Zoom>
              )}
              {gameState.status === "finished" && (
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
                          <UserAvatar user={gameState.winner} />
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
            </>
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
      <RockPaperScissorsToggle
        display={inGame && gameState.status === "playing"}
        handleSubmitChoice={handleSubmitChoice}
        history={gameState.history}
      />
    </Box>
  );
};

export default Gameplay;
