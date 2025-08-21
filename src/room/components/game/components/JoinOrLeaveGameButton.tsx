import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import type { UserType, PlayersType } from "../../../../types";
import { gamesSocket } from "../../../../socketio/socket";
interface props {
  createOrJoinGame: () => void;
  user: UserType;
  players: PlayersType;
}

const JoinOrLeaveButton = ({ createOrJoinGame, user, players }: props) => {
  const isPlaying =
    players.player1?.id === user.id || players.player2?.id === user.id;

  const leaveGame = () => {
    gamesSocket.emit("leaveAllGames");
  };

  if (!isPlaying)
    return (
      <Box>
        <Stack direction={"row"} spacing={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={createOrJoinGame}
            size="large"
          >
            Join Game
          </Button>
        </Stack>
      </Box>
    );

  return (
    <Box>
      <Stack direction={"row"} spacing={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={leaveGame}
          size="large"
        >
          Leave Game
        </Button>
      </Stack>
    </Box>
  );
};

export default JoinOrLeaveButton;
