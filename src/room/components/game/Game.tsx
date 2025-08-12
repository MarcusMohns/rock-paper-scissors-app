import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type { UserType } from "../../../types";
import Player from "./components/Player";

const Game = ({ usersInRoom }: { usersInRoom: UserType[] }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        minHeight: "50vh",
        grow: 1,
        m: 5,
      }}
    >
      <Stack
        direction="row"
        spacing={10}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Player player={usersInRoom[0] ? usersInRoom[0] : undefined} />
        <img
          src="images/crossed-swords.svg"
          alt="VS"
          width="100"
          height="100"
        />
        <Player player={usersInRoom[1] ? usersInRoom[1] : undefined} />
      </Stack>
    </Box>
  );
};

export default Game;
