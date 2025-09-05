import Button from "@mui/material/Button";
import Zoom from "@mui/material/Zoom";
import { UserContext } from "../../../../../../Context";
import { useContext } from "react";
import Stack from "@mui/material/Stack";
import { handleLoseGame } from "../../../gameSocketHandlers";

type ActionButtonsProps = {
  display: boolean;
  gameName: string;
};

const ActionButtons = ({ display, gameName }: ActionButtonsProps) => {
  const user = useContext(UserContext);

  return (
    <Stack direction="row" spacing={2}>
      <Zoom in={display} timeout={300}>
        <Button
          onClick={() => handleLoseGame(gameName, user)}
          variant="contained"
          color="secondary"
        >
          Give up
        </Button>
      </Zoom>
      <Zoom in={display} timeout={500}>
        <Button variant="contained" color="secondary">
          Paper
        </Button>
      </Zoom>
      <Zoom in={display} timeout={700}>
        <Button variant="contained" color="secondary">
          Scissor
        </Button>
      </Zoom>
    </Stack>
  );
};

export default ActionButtons;
