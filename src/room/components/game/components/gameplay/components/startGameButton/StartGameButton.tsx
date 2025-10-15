import Button from "@mui/material/Button";
import TimedErrorMsg from "../../../../../../../components/TimedErrorMsg";
import { useCallback, useState, useEffect } from "react";
import type { ErrorType, ResponseType } from "../../../../../../../types";
import { gamesSocket, socket } from "../../../../../../../socketio/socket";
import Box from "@mui/material/Box";
import StartGameCountdown from "./components/StartGameCountdown";
import Zoom from "@mui/material/Zoom";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

type StartGameButtonProps = {
  handleStartGame: (gameName: string) => void;
  gameName: string;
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
    // Called when the start game button is clicked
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

  const startCountdownHandler = useCallback(() => {
    // Called when socketio emits startCountdown (both players recieve this)
    handleSetCountdownActive(true);
  }, [handleSetCountdownActive]);

  useEffect(() => {
    socket.on("startCountdown", startCountdownHandler);
    return () => {
      socket.off("startCountdown", startCountdownHandler);
    };
  }, [startCountdownHandler]);

  return (
    <Zoom in={true}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        {countdownActive ? (
          <StartGameCountdown
            handleStartGame={handleStartGame}
            handleSetCountdownActive={handleSetCountdownActive}
            gameName={gameName}
          />
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <TimedErrorMsg
              message={error.message}
              status={error.status}
              timer={2000}
              handleSetError={handleSetError}
            />
            <Button
              variant="contained"
              color="success"
              onClick={() => startGameCountdown(gameName)}
              endIcon={<PlayArrowIcon />}
            >
              Start Game
            </Button>
          </Box>
        )}
      </Box>
    </Zoom>
  );
};

export default StartGameButton;
