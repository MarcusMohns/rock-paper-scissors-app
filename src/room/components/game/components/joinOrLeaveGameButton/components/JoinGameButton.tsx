import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { gamesSocket } from "../../../../../../socketio/socket";
import { useState, useCallback } from "react";
import type { ErrorType } from "../../../../../../types";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import DoDisturbIcon from "@mui/icons-material/DoDisturb";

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
          setTimeout(() => setError({ status: false, message: "" }), 2000);
        }
      }
    );
  }, [gameName]);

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
          color={error.status ? "error" : "success"}
          onClick={createOrJoinGame}
          size="medium"
          endIcon={error.status ? <DoDisturbIcon /> : <ArrowDownwardIcon />}
          sx={{ px: { xs: 1, sm: 2 } }}
        >
          {error.status ? <Box>{error.message}</Box> : <Box>Join Game</Box>}
        </Button>
      </Stack>
    </Box>
  );
};

export default JoinGameButton;
