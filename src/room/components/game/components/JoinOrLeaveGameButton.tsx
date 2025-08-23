import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import type { UserType, PlayersType } from "../../../../types";
import { gamesSocket } from "../../../../socketio/socket";
import TimedErrorMsg from "../../../../components/TimedErrorMsg";
import { useState, useCallback } from "react";
import type { ErrorType } from "../../../../types";
interface props {
  user: UserType;
  players: PlayersType;
  roomName: string;
}

const JoinOrLeaveButton = ({ user, players, roomName }: props) => {
  const isPlaying =
    players.player1?.id === user.id || players.player2?.id === user.id;

  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });

  const createOrJoinGame = useCallback(() => {
    gamesSocket.emit(
      "createOrJoinGame",
      roomName,
      (response: { status: string }) => {
        if (response.status === "ok") {
          // Game created or joined successfully
          console.log("Game created or joined successfully");
        } else {
          // Handle error
          setError({ status: true, message: response.status });
        }
      }
    );
  }, [roomName]);

  const leaveGame = () => {
    gamesSocket.emit("leaveAllGames");
  };

  const handleSetError = useCallback((error: ErrorType) => {
    setError(error);
  }, []);

  if (!isPlaying)
    return (
      <Box sx={{ my: 5, textAlign: "end", width: "80%" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={createOrJoinGame}
          size="large"
        >
          Join Game
        </Button>
        <TimedErrorMsg
          handleSetError={handleSetError}
          message={error.message}
          status={error.status}
          timer={3000}
        />
      </Box>
    );

  return (
    <Box sx={{ my: 5, textAlign: "end", width: "80%" }}>
      <Button
        variant="contained"
        color="primary"
        onClick={leaveGame}
        size="large"
      >
        Leave Game
      </Button>
    </Box>
  );
};

export default JoinOrLeaveButton;
