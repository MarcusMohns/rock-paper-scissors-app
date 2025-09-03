import type { UserType, PlayersType } from "../../../../../types";
import JoinGameButton from "./components/JoinGameButton";
import LeaveGameButton from "./components/LeaveGameButton";
interface props {
  user: UserType;
  players: PlayersType;
  gameName: string;
  inGame: boolean;
  handleResetGameState: () => void;
}

const JoinOrLeaveButton = ({
  user,
  players,
  gameName,
  inGame,
  handleResetGameState,
}: props) => {
  const isPlaying =
    players.player1?.id === user.id || players.player2?.id === user.id;

  if (!isPlaying) return <JoinGameButton gameName={gameName} />;
  else
    return (
      <LeaveGameButton
        gameName={gameName}
        inGame={inGame}
        handleResetGameState={handleResetGameState}
      />
    );
};

export default JoinOrLeaveButton;
