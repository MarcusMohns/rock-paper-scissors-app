import Stack from "@mui/material/Stack";
import Player from "./Player";
import type { PlayersType, UserType } from "../../../../types";
import { memo } from "react";
import Grow from "@mui/material/Grow";
interface PlayersProps {
  players: PlayersType;
  winner: UserType | "draw" | null;
}

const Players = ({ players, winner }: PlayersProps) => {
  const player1Won =
    winner === "draw" || winner === null || players.player1 === null
      ? false
      : players.player1.id === winner.id;
  const player2Won =
    winner === "draw" || winner === null || players.player2 === null
      ? false
      : players.player2.id === winner.id;
  return (
    <Grow in={true} timeout={500}>
      <Stack
        direction="row"
        spacing={{ xs: 3, md: 10 }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: { xs: 6, md: 3 },
        }}
      >
        <Player player={players.player1} winner={player1Won} />
        <img src="images/crossed-swords.svg" alt="VS" width="50" height="50" />
        <Player player={players.player2} winner={player2Won} />
      </Stack>
    </Grow>
  );
};

export default memo(Players);
