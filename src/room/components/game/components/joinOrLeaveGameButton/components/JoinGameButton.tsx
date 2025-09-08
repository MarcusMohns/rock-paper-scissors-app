import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { gamesSocket } from "../../../../../../socketio/socket";
import TimedErrorMsg from "../../../../../../components/TimedErrorMsg";
import { useState, useCallback } from "react";
import type { ErrorType } from "../../../../../../types";
interface props {
  gameName: string;
}

const JoinGameButton = ({ gameName }: props) => {
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });

  const createOrJoinGame = useCallback(() => {
    gamesSocket.emit(
      "createOrJoinGame",
      gameName,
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
  }, [gameName]);

  const handleSetError = useCallback((error: ErrorType) => {
    setError(error);
  }, []);

  return (
    <Box sx={{ textAlign: "end", width: "80%" }}>
      <Button
        variant="contained"
        color={error.status ? "error" : "primary"}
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
};

export default JoinGameButton;
