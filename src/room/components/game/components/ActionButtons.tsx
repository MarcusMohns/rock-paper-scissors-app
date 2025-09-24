import Button from "@mui/material/Button";
import Zoom from "@mui/material/Zoom";
import { UserContext } from "../../../../Context";
import { useContext } from "react";
import Stack from "@mui/material/Stack";
import { handleLoseGame, handleResetGame } from "../gameSocketHandlers";
import type { StatusType } from "../../../../types";
import EmojiFlagsIcon from "@mui/icons-material/EmojiFlags";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

type ActionButtonsProps = {
  gameStatus: StatusType;
  gameName: string;
  inGame: boolean;
};

const ActionButtons = ({
  gameStatus,
  gameName,
  inGame,
}: ActionButtonsProps) => {
  const user = useContext(UserContext);

  // TODO Move handle lose game into here and make it disabled if we havnt recieved "OK" from callback etc

  return (
    <Zoom in={true} timeout={500}>
      <Stack direction="row" gap={2}>
        <Button
          onClick={() => handleLoseGame(gameName, user)}
          variant="contained"
          color="error"
          startIcon={<EmojiFlagsIcon />}
          disabled={gameStatus !== "playing" || inGame === false}
          size="small"
        >
          Give up
        </Button>
        <Button
          onClick={() => handleResetGame(gameName)}
          variant="contained"
          color="warning"
          startIcon={<RestartAltIcon />}
          disabled={gameStatus !== "finished" || inGame === false}
          size="small"
        >
          Reset
        </Button>
      </Stack>
    </Zoom>
  );
};

export default ActionButtons;
