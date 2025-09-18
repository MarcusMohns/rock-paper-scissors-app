import Box from "@mui/material/Box";
import PlayerDecision from "./components/PlayerDecision";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import { useCallback, useState, useContext, useEffect } from "react";
import type {
  GameStateType,
  RoundType,
  PlayersType,
  UserType,
} from "../../../../../types";
import Countdown from "./components/Countdown";
import { Stack } from "@mui/material";
import { gamesSocket } from "../../../../../socketio/socket";
import { UserContext } from "../../../../../Context";
import CombatLog from "./components/CombatLog";
import { endRound, submitChoice } from "./gameLogic";
import { getWinner } from "../../store";

type GameplayProps = {
  gameName: string;
  inGame: boolean;
  players: PlayersType;
  initialGameState: GameStateType;
  handleUpdateGameState: (winner: UserType, gameState: GameStateType) => void;
};
const Gameplay = ({
  gameName,
  inGame,
  players,
  initialGameState,
  handleUpdateGameState,
}: GameplayProps) => {
  const user = useContext(UserContext);
  const [showCountdown, setShowCountdown] = useState<boolean>(true);
  const [gameState, setGameState] = useState(initialGameState);
  // TODO Remove this and just use the state in game

  const handleSetGameState = useCallback((gameState: GameStateType) => {
    setGameState(gameState);
  }, []);

  const handleGameOver = useCallback(
    (state: GameStateType) => {
      setShowCountdown(false);
      const winner = getWinner(state.rounds, players);
      if (winner) {
        handleUpdateGameState(winner, gameState);
      } else {
        console.log("error determining winner");
      }
    },
    [players, gameState, handleUpdateGameState]
  );

  const handleUpdateChoices = useCallback((rounds: RoundType[]) => {
    setGameState((prevGameState) => ({ ...prevGameState, rounds: rounds }));
  }, []);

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
      // TODO error handling if selected is null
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

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
      gap={5}
    >
      <CombatLog log={gameState.combatLog} />
      <Box
        sx={{
          minHeight: "50px",
        }}
      >
        {showCountdown && <Countdown handleEndRound={handleEndRound} />}
      </Box>
      <Stack direction="row">
        <PlayerDecision />
        <Box>Result</Box>
        <PlayerDecision />
      </Stack>
      <RockPaperScissorsToggle
        display={inGame}
        handleSubmitChoice={handleSubmitChoice}
        combatLog={gameState.combatLog}
      />
    </Box>
  );
};

export default Gameplay;
