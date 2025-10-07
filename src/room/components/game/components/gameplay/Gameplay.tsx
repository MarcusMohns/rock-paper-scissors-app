import Box from "@mui/material/Box";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type {
  GameStateType,
  RoundType,
  PlayersType,
  RoundHistoryType,
} from "../../../../../types";
import Countdown from "./components/Countdown";
import { gamesSocket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import { endRound, submitChoice, gameResults } from "./gameLogic";
import MoveDisplay from "./components/moveDisplay/MoveDisplay";
import PlayerResult from "./components/playerResult/PlayerResult";
import Typography from "@mui/material/Typography";
import StartGameButton from "./components/startGameButton/StartGameButton";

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
        width: { xs: "100%", xl: "70%" }, // "100%",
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
        {players.player1 ? (
          <PlayerResult
            elementIndex={1}
            isPlayer1={isPlayer1}
            playerName={players.player1.name}
            playerMoves={player1.moves}
            playerScore={player1.score}
            roundQty={rounds.length}
          />
        ) : (
          <PlayerResult
            elementIndex={1}
            isPlayer1={isPlayer1}
            playerName="Player 1"
            playerMoves={player1.moves}
            playerScore={player1.score}
            roundQty={rounds.length}
          />
        )}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {previousRound && previousRound.winner && (
            <Typography variant="overline">
              {previousRound?.player1Choice} vs {previousRound?.player2Choice} -{" "}
              {previousRound.winner !== "draw"
                ? previousRound.winner.name
                : "Draw"}
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "350px",
          }}
        >
          {!showIngameCountdown && inGame && gameState.status === "waiting" && (
            <StartGameButton
              handleShowIngameCountdown={handleShowIngameCountdown}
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
        </Box>
        {players.player2 ? (
          <PlayerResult
            elementIndex={2}
            isPlayer1={isPlayer1}
            playerName={players.player2.name}
            playerMoves={player2.moves}
            playerScore={player2.score}
            roundQty={rounds.length}
          />
        ) : (
          <PlayerResult
            elementIndex={2}
            isPlayer1={isPlayer1}
            playerName="Player 2"
            playerMoves={player2.moves}
            playerScore={player2.score}
            roundQty={rounds.length}
          />
        )}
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
