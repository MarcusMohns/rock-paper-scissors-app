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
import Collapse from "@mui/material/Collapse";
import { TransitionGroup } from "react-transition-group";
import { useCallback, useRef, useEffect } from "react";
import { socket } from "../../socketio/socket";
import type { RoomResponseType, ErrorType } from "../../types";

const LobbyRoomList = ({ handleSetInRoom, rooms }: RoomsType) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInput, setDialogInput] = useState({
    roomName: "",
  });
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });
  const timer = useRef<null | ReturnType<typeof setTimeout>>(null);

  const handleError = useCallback(
    (message: string) => {
      // Set Error to true for 2 seconds (time for user to read error message)
      if (!error.status) {
        // If error is not already displayed
        setError({ status: true, message });
        timer.current = setTimeout(
          () => setError({ status: false, message }),
          2000
        );
      }
    },
    [error]
  );

  const createRoom = useCallback(
    (roomName: string) => {
      if (!roomName) return;
      socket.emit("createRoom", roomName, (response: RoomResponseType) => {
        if (response.status === "ok") {
          handleSetInRoom(response.roomName);
        } else {
          handleError(response.status);
        }
      });
    },
    [handleSetInRoom, handleError]
  );

  const handleClickOpen = () => {
    setDialogOpen(true);
  };
  const handleClose = () => {
    setDialogOpen(false);
  };

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDialogInput({ ...dialogInput, roomName: event.target.value });
    if (error.message === "Room already exists") {
      setError({ ...error, status: false });
    }
  };

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <Box
      className="rooms"
      sx={{
        width: { xs: "100%", lg: "40%" },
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
          <Collapse in={error.status}>
            <Typography
              variant="subtitle2"
              color="error"
              sx={{ textAlign: "center" }}
            >
              {error.message}
            </Typography>
          </Collapse>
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
