import JoinGameButton from "./components/JoinGameButton";
import LeaveGameButton from "./components/LeaveGameButton";
import { memo } from "react";
interface props {
  gameName: string;
  inGame: boolean;
  gameStatus: "waiting" | "playing" | "finished";
}

const JoinOrLeaveButton = ({ gameName, inGame, gameStatus }: props) => {
  if (!inGame) return <JoinGameButton gameName={gameName} />;
  else
    return (
      <LeaveGameButton
        gameName={gameName}
        inGame={inGame}
        gameStatus={gameStatus}
      />
    );
};

export default memo(JoinOrLeaveButton);
