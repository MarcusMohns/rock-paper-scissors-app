import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { gamesSocket } from "../../../../../../socketio/socket";
import TimedErrorMsg from "../../../../../../components/TimedErrorMsg";
import { useState, useCallback } from "react";
import type { ErrorType } from "../../../../../../types";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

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
    <Box
      sx={{
        ml: { xs: "0px", sm: "auto" },
      }}
    >
      <Stack sx={{ display: "flex", alignItems: "center" }}>
        <Button
          variant="contained"
          color="success"
          onClick={createOrJoinGame}
          size="medium"
          endIcon={<ArrowDownwardIcon />}
          sx={{ px: { xs: 1, sm: 2 } }}
        >
          Join Game
        </Button>
        <TimedErrorMsg
          handleSetError={handleSetError}
          message={error.message}
          status={error.status}
          timer={3000}
        />
      </Stack>
    </Box>
  );
};

export default JoinGameButton;
