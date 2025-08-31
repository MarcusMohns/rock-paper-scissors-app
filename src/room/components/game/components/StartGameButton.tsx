import Button from "@mui/material/Button";
import TimedErrorMsg from "../../../../components/TimedErrorMsg";
import { useCallback, useState } from "react";
import type { ErrorType, ResponseType } from "../../../../types";
import { gamesSocket } from "../../../../socketio/socket";

type StartGameButtonProps = {
  roomName: string;
  //   startGameCountdown: () => void;
};
const StartGameButton = ({ roomName }: StartGameButtonProps) => {
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });

  const handleSetError = useCallback((error: ErrorType) => {
    setError(error);
  }, []);

  const startGameCountdown = useCallback(
    (roomName: string) => {
      if (!roomName) return;

      gamesSocket.emit(
        "startGameCountdown",
        roomName,
        (response: ResponseType) => {
          if (response.status === "ok") {
            // Game created successfully
            console.log("Starting Countdown");
          } else {
            // Handle error
            handleSetError({ status: true, message: response.status });
          }
        }
      );
    },
    [handleSetError]
  );

  return (
    <>
      <Button
        variant="contained"
        color="success"
        onClick={() => startGameCountdown(roomName)}
      >
        Start Game
      </Button>
      <TimedErrorMsg
        message={error.message}
        status={error.status}
        timer={2000}
        handleSetError={handleSetError}
      />
    </>
  );
};

export default StartGameButton;
