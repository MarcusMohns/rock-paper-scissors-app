import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { gamesSocket } from "../../../../../../socketio/socket";
import { useCallback } from "react";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { useError } from "../../../../../../hooks/useError";
import Snackbar from "@mui/material/Snackbar";

type props = {
  gameName: string;
};

const JoinGameButton = ({ gameName }: props) => {
  const { error, handleSetError } = useError();

  const joinGame = useCallback(() => {
    gamesSocket.emit(
      "createOrJoinGame",
      gameName,
      (response: { status: string }) => {
        if (response.status !== "ok") {
          handleSetError({ status: true, message: response.status });
        }
      }
    );
  }, [gameName, handleSetError]);

  return (
    <Box
      sx={{
        ml: { xs: "0px", sm: "auto" },
      }}
    >
      <Stack
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Button
          variant="contained"
          color="success"
          disabled={error.status}
          onClick={joinGame}
          size="medium"
          endIcon={<ArrowDownwardIcon />}
          sx={{ px: { xs: 1, sm: 2 } }}
        >
          Join Game
        </Button>
      </Stack>
      <Snackbar
        open={error.status}
        autoHideDuration={2500}
        onClose={() => handleSetError({ ...error, status: false })}
        // No need to reset the error message, makes the snackbar animation look weird
        message={error.message}
      />
    </Box>
  );
};

export default JoinGameButton;
