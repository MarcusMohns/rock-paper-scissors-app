import Button from "@mui/material/Button";

import Stack from "@mui/material/Stack";
import { handleResetGame } from "../gameSocketHandlers";
import type { StatusType } from "../../../../types";
import EmojiFlagsIcon from "@mui/icons-material/EmojiFlags";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

type ActionButtonsProps = {
  gameStatus: StatusType;
  gameName: string;
  inGame: boolean;
  concede: () => void;
};

const ActionButtons = ({
  gameStatus,
  gameName,
  inGame,
  concede,
}: ActionButtonsProps) => {
  // TODO Move handle lose game into here and make it disabled if we havnt recieved "OK" from callback etc

  return (
    <Stack direction="row" gap={1}>
      <Button
        onClick={concede}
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
  );
};

export default ActionButtons;
