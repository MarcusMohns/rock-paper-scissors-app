import Button from "@mui/material/Button";
import TimedErrorMsg from "../../../../../components/TimedErrorMsg";
import { useCallback, useState, useEffect } from "react";
import type { ErrorType, ResponseType } from "../../../../../types";
import { gamesSocket, socket } from "../../../../../socketio/socket";
import Box from "@mui/material/Box";
import StartGameCountdown from "./components/StartGameCountdown";

type StartGameButtonProps = {
  gameName: string;
  handleStartGame: (gameName: string) => void;
};
const StartGameButton = ({
  gameName,
  handleStartGame,
}: StartGameButtonProps) => {
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });
  const [countdownActive, setCountdownActive] = useState(false);

  const handleSetError = useCallback((error: ErrorType) => {
    setError(error);
  }, []);

  const handleSetCountdownActive = useCallback((active: boolean) => {
    setCountdownActive(active);
  }, []);

  const startGameCountdown = useCallback(
    (roomName: string) => {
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
    socket.on("startCountdown", () => handleSetCountdownActive(true));
    return () => {
      socket.off("startCountdown", () => handleSetCountdownActive(true));
    };
  }, [handleSetCountdownActive]);

  return (
    <Box>
      {countdownActive ? (
        <StartGameCountdown
          handleSetCountdownActive={handleSetCountdownActive}
          handleStartGame={handleStartGame}
          gameName={gameName}
        />
      ) : (
        <Box>
          <Button
            variant="contained"
            color="success"
            onClick={() => startGameCountdown(gameName)}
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
