import type { RoomsType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import RoomCard from "./LobbyRoom";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";

const LobbyRoomList = ({ joinRoom, createRoom, rooms }: RoomsType) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInput, setDialogInput] = useState({
    roomName: "",
  });

  const handleClickOpen = () => {
    setDialogOpen(true);
  };
  const handleClose = () => {
    setDialogOpen(false);
  };

  return (
    <Box
      className="rooms"
      sx={{
        width: { xs: "100%", md: "50%", lg: "30%" },
        height: "100%",
        minHeight: "70vh",
        p: 2,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "background.paper",
        gap: 2,
        boxShadow: 1,
      }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Rooms
        </Typography>
        <Button
          onClick={handleClickOpen}
          color="secondary"
          variant="contained"
          sx={{ mt: "auto", ml: "auto", width: "max-content" }}
          size="large"
          endIcon={<AddCircleRoundedIcon />}
        >
          Create Room
        </Button>
        <Dialog
          open={dialogOpen}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">Create a room</DialogTitle>
          <DialogContent
            sx={{ display: "flex", justifyContent: "center", p: 15 }}
          >
            <DialogContentText id="alert-dialog-description">
              <TextField
                autoFocus
                margin="dense"
                id="name"
                label="Room name"
                type="text"
                fullWidth
                color="info"
                variant="standard"
                onChange={(e) => {
                  setDialogInput({ ...dialogInput, roomName: e.target.value });
                }}
              />
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} variant="outlined" color="info">
              Close
            </Button>
            <Button
              onClick={() => createRoom(dialogInput.roomName)}
              autoFocus
              variant="contained"
              color="secondary"
            >
              Create
            </Button>
          </DialogActions>
        </Dialog>
      </Stack>
      <Box>
        {rooms.map((room) => (
          // add animation when rendered
          <RoomCard key={room.name} joinRoom={joinRoom} room={room} />
        ))}
      </Box>
    </Box>
  );
};

export default LobbyRoomList;
