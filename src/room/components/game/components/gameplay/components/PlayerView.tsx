import GameFinishedAlert from "./gameFinishedAlert/GameFinishedAlert";
import StartGameButton from "./startGameButton/StartGameButton";
import MoveDisplay from "./moveDisplay/MoveDisplay";
import Countdown from "./Countdown";
import type {
  GameStateType,
  UserType,
  RoundHistoryType,
  PlayersType,
} from "../../../../../../types";

type props = {
  gameState: GameStateType;
  user: UserType;
  showIngameCountdown: boolean;
  handleStartGame: (gameName: string) => void;
  gameName: string;
  handleEndRound: () => void;
  previousRound: RoundHistoryType;
  players: PlayersType;
  isPlayer1: boolean;
};

const PlayerView = ({
  gameState,
  user,
  showIngameCountdown,
  handleStartGame,
  gameName,
  handleEndRound,
  previousRound,
  players,
  isPlayer1,
}: props) => {
  return (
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
  );
};

export default PlayerView;
