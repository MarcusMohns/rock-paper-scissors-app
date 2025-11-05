import Box from "@mui/material/Box";
import RockPaperScissorsToggle from "./components/RockPaperScissorsToggles";
import type {
  GameStateType,
  RoundType,
  PlayersType,
  RoundHistoryType,
} from "../../../../../types";
import Countdown from "./components/Countdown";
import MoveDisplay from "./components/moveDisplay/MoveDisplay";
import PlayerResult from "./components/playerResult/PlayerResult";
import StartGameButton from "./components/startGameButton/StartGameButton";
import UserAvatar from "../../../../../components/UserAvatar";
import GameFinishedAlert from "./components/gameFinishedAlert/GameFinishedAlert";
import Zoom from "@mui/material/Zoom";
import Fade from "@mui/material/Fade";
import { useGamePlay } from "../../../../../hooks/useGameplay";
import ToastAlert from "../../../../../components/ToastAlert";
import SpectatorView from "./components/SpectatorView";

type props = {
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
}: props) => {
  const {
    showIngameCountdown,
    player1,
    player2,
    isPlayer1,
    user,
    error,
    handleSetError,
    handleStartGame,
    handleEndRound,
    handleSubmitChoice,
  } = useGamePlay({
    gameName,
    gameState,
    players,
    rounds,
    handleSetGameState,
  });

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
              <SpectatorView status={gameState.status} />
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
      {error && (
        <ToastAlert
          open={error.status}
          handleClose={() => handleSetError({ ...error, status: false })}
          message={error.message}
          severity="warning"
        />
      )}
    </Box>
  );
};

export default Gameplay;
