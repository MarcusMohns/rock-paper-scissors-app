import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { gamesSocket } from "../../../../../../socketio/socket";
import { useState } from "react";
import { Typography } from "@mui/material";
interface props {
  gameName: string;
  inGame: boolean;
  handleResetGameState: () => void;
}

const LeaveGameButton = ({ gameName, inGame, handleResetGameState }: props) => {
  const [dialogOpen, setDialogOpen] = useState(false);

  const leaveGame = (gameName: string) => {
    gamesSocket.emit("leaveAllGames", gameName);
    handleResetGameState();
  };

  const handleClickOpenDialog = () => {
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  return (
    <Box sx={{ my: 5, textAlign: "end", width: "80%" }}>
      <Dialog onClose={handleCloseDialog} open={dialogOpen}>
        <DialogTitle>Are you sure you want to leave the game?</DialogTitle>
        <DialogContent>
          <Typography variant="subtitle2">You will concede the game</Typography>
          <DialogActions>
            <Button
              variant="contained"
              color="success"
              onClick={() => leaveGame(gameName)}
              size="large"
            >
              Yes
            </Button>

            <Button
              variant="contained"
              color="success"
              onClick={handleCloseDialog}
              size="large"
            >
              No
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <Button
        variant="contained"
        color="primary"
        onClick={inGame ? handleClickOpenDialog : () => leaveGame(gameName)}
        size="large"
      >
        Leave Game
      </Button>
    </Box>
  );
};

export default LeaveGameButton;
