import Button from "@mui/material/Button";
import Zoom from "@mui/material/Zoom";
import { UserContext } from "../../../../../../Context";
import { useContext } from "react";
import Stack from "@mui/material/Stack";
import { handleLoseGame, handleResetGame } from "../../../gameSocketHandlers";
import type { StatusType } from "../../../../../../types";
import EmojiFlagsIcon from "@mui/icons-material/EmojiFlags";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import Box from "@mui/material/Box";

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
    <Box>
      <Zoom in={true} timeout={500}>
        <Stack direction="row" gap={2}>
          <Button
            onClick={() => handleLoseGame(gameName, user)}
            variant="contained"
            color="error"
            startIcon={<EmojiFlagsIcon />}
            disabled={gameStatus !== "playing" || inGame === false}
          >
            Give up
          </Button>
          <Button
            onClick={() => handleResetGame(gameName)}
            variant="contained"
            color="secondary"
            startIcon={<RestartAltIcon />}
            disabled={gameStatus !== "finished" || inGame === false}
          >
            Reset
          </Button>
        </Stack>
      </Zoom>
    </Box>
  );
};

export default ActionButtons;
