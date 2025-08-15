import type { RoomsType } from "../../types";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import LobbyRoom from "./LobbyRoom";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import Zoom from "@mui/material/Zoom";
import { TransitionGroup } from "react-transition-group";
import { useCallback } from "react";
import { socket } from "../../socketio/socket";
import type { RoomResponseType } from "../../types";

const LobbyRoomList = ({ handleSetInRoom, rooms }: RoomsType) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInput, setDialogInput] = useState({
    roomName: "",
  });
  const [error, setError] = useState("");

  const createRoom = useCallback(
    (roomName: string) => {
      if (!roomName) return;
      // Add better error handling
      socket.emit("createRoom", roomName, (response: RoomResponseType) => {
        if (response.status === "ok") {
          handleSetInRoom(response.roomName);
        } else {
          setError(response.status);
        }
      });
    },
    [handleSetInRoom]
  );

  const handleClickOpen = () => {
    setDialogOpen(true);
  };
  const handleClose = () => {
    setDialogOpen(false);
  };

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDialogInput({ ...dialogInput, roomName: event.target.value });
    if (error === "Room already exists") {
      setError("");
    }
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
          aria-labelledby="create-room-alert"
          aria-describedby="alert-dialog-description"
          sx={
            {
              // change backgroundcolor
            }
          }
        >
          <DialogTitle id="create-room-alert">Create a room</DialogTitle>
          <DialogContent
            sx={{
              display: "flex",
              justifyContent: "center",
              p: 10,
            }}
          >
            <DialogContentText id="alert-dialog-description" component="div">
              <TextField
                autoFocus
                margin="dense"
                id="name"
                label="Room name"
                type="text"
                fullWidth
                color="info"
                variant="standard"
                value={dialogInput.roomName}
                autoComplete="off"
                error={!dialogInput.roomName}
                helperText={!dialogInput.roomName ? "Room name required" : ""}
                onChange={handleOnChange}
              />
            </DialogContentText>
          </DialogContent>
          <Typography
            variant="subtitle2"
            color="error"
            sx={{ textAlign: "center" }}
          >
            {error}
          </Typography>
          <DialogActions>
            <Button onClick={handleClose} variant="outlined" color="info">
              Close
            </Button>
            <Button
              onClick={() => createRoom(dialogInput.roomName)}
              autoFocus
              variant="contained"
              color="secondary"
              disabled={!dialogInput.roomName}
            >
              Create
            </Button>
          </DialogActions>
        </Dialog>
      </Stack>
      <Box
        sx={{
          gap: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <TransitionGroup>
          {rooms.map((room) => (
            // add animation when rendered
            <Zoom>
              <Box sx={{ height: "100%" }}>
                <LobbyRoom
                  key={room.name}
                  handleSetInRoom={handleSetInRoom}
                  room={room}
                />
              </Box>
            </Zoom>
          ))}
        </TransitionGroup>
      </Box>
    </Box>
  );
};

export default LobbyRoomList;
