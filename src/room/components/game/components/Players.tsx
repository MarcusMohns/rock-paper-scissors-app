import Stack from "@mui/material/Stack";
import Player from "./Player";
import type { PlayersType } from "../../../../types";

interface PlayersProps {
  players: PlayersType;
  createOrJoinGame: () => void;
}

const Players = ({ players, createOrJoinGame }: PlayersProps) => {
  return (
    <Stack
      direction="row"
      spacing={{ xs: 3, md: 10 }}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Player player={players.player1} createOrJoinGame={createOrJoinGame} />
      <img src="images/crossed-swords.svg" alt="VS" width="100" height="100" />
      <Player player={players.player2} createOrJoinGame={createOrJoinGame} />
    </Stack>
  );
};

export default Players;
