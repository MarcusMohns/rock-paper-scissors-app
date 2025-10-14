import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { useState } from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import type { GameStateType } from "../../../../../../types";

const GameFinishedAlert = ({ gameState }: { gameState: GameStateType }) => {
  const [open, setOpen] = useState(true);
  const handleClose = () => setOpen(false);
  if (!gameState.winner) return null;
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          p: 2,
          bgcolor: "background.paper",
          boxShadow: 24,
        }}
      >
        <Stack
          direction="row"
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography id="modal-modal-title" variant="h6" component="h2">
            {gameState.winner === "draw"
              ? "Draw!"
              : `${gameState.winner.name} won!`}
          </Typography>
          <Button onClick={handleClose} color="info">
            <CloseIcon />
          </Button>
        </Stack>
        {gameState.winner === "draw" ? (
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            The game has ended in a draw
          </Typography>
        ) : (
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            {gameState.winner.name} has won the game
          </Typography>
        )}
      </Box>
    </Modal>
  );
};

export default GameFinishedAlert;
