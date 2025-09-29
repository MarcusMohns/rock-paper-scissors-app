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
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const { player1, player2 } = gameResults({ rounds, players });

  const handleGameOver = useCallback(() => {
    setShowCountdown(false);
  }, []);

  const handleUpdateChoices = useCallback(
    (rounds: RoundType[]) => {
      handleSetGameState({ ...gameState, rounds: rounds });
    },
    [gameState, handleSetGameState]
  );

  const handleSetShowCountdown = useCallback((bool: boolean) => {
    setShowCountdown(bool);
  }, []);

  const handleEndRound = useCallback(() => {
    // This is called at the end of countdown
    endRound({
      gameName,
      players,
      gameState,
      handleSetShowCountdown,
      handleSetGameState,
      handleGameOver,
    });
  }, [
    gameName,
    players,
    gameState,
    handleSetShowCountdown,
    handleGameOver,
    handleSetGameState,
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
    gamesSocket.on("choiceSubmitted", handleUpdateChoices);
    return () => {
      gamesSocket.off("choiceSubmitted", handleUpdateChoices);
    };
  }, [handleSetGameState, handleUpdateChoices]);

  if (players.player1 === null || players.player2 === null) {
    return <Box>No players found</Box>;
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: { xs: "100%", lg: "80%" },
      }}
      gap={5}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: isPlayer1 ? "column-reverse" : "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "200px",
          width: "100%",
          backgroundColor: "primary.main",
          boxShadow: 5,
          m: 2,
          borderRadius: 2,
        }}
      >
        <PlayerResult
          playerNum={1}
          playerName={players.player1.name}
          playerMoves={player1.moves}
          playerScore={player1.score}
          roundQty={rounds.length}
        />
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
          {showCountdown ? (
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
        <PlayerResult
          playerNum={2}
          playerName={players.player2.name}
          playerMoves={player2.moves}
          playerScore={player2.score}
          roundQty={rounds.length}
        />
      </Box>
      <RockPaperScissorsToggle
        display={inGame}
        handleSubmitChoice={handleSubmitChoice}
        history={gameState.history}
      />
    </Box>
  );
};

export default Gameplay;
