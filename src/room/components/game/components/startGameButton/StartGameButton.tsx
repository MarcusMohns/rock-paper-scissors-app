import Button from "@mui/material/Button";
import TimedErrorMsg from "../../../../../components/TimedErrorMsg";
import { useCallback, useState, useEffect } from "react";
import type { ErrorType, ResponseType } from "../../../../../types";
import { gamesSocket } from "../../../../../socketio/socket";
import Box from "@mui/material/Box";
import StartGameCountdown from "./StartGameCountdown";
import { socket } from "../../../../../socketio/socket";

type StartGameButtonProps = {
  roomName: string;
  handleStartGame: () => void;
};
const StartGameButton = ({
  roomName,
  handleStartGame,
}: StartGameButtonProps) => {
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });
  const [countDownActive, setCountDownActive] = useState(false);

  const handleSetError = useCallback((error: ErrorType) => {
    setError(error);
  }, []);

  const handleSetCountDownActive = useCallback((active: boolean) => {
    setCountDownActive(active);
  }, []);

  const startGameCountdown = useCallback(
    (roomName: string) => {
      if (!roomName) return;
      gamesSocket.emit(
        "startGameCountdown",
        roomName,
        (response: ResponseType) => {
          if (response.status !== "ok") {
            handleSetError({ status: true, message: response.status });
          }
        }
      );
    },
    [handleSetError]
  );

  useEffect(() => {
    socket.on("startCountdown", () => handleSetCountDownActive(true));
    return () => {
      socket.off("startCountdown", () => handleSetCountDownActive(true));
    };
  }, [handleSetCountDownActive]);

  return (
    <Box>
      {countDownActive ? (
        <StartGameCountdown
          handleSetCountDownActive={handleSetCountDownActive}
          handleStartGame={handleStartGame}
        />
      ) : (
        <Box>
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
        </Box>
      )}
    </Box>
  );
};

export default StartGameButton;
