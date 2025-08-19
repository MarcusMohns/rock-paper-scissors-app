import React from "react";
import {
  //   Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ErrorType, RoomResponseType } from "../../../types";
import Collapse from "@mui/material/Collapse";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import { socket, gamesSocket } from "../../../socketio/socket";

const CreateRoomBtnDialog = ({
  handleSetInRoom,
}: {
  handleSetInRoom: (roomName: string) => void;
}) => {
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

      const createGamePromise = new Promise<void>((resolve, reject) => {
        // Make and resolve promise to createGame before creating the room to make sure there is never a scenario where there is a room but no game
        gamesSocket.emit(
          "createGame",
          roomName,
          (response: RoomResponseType) => {
            if (response.status !== "ok") {
              handleError(response.status);
              throw new Error("Error creating room: " + response.status);
              reject(response.status);
            } else {
              resolve();
            }
          }
        );
      });
      createGamePromise.then(() => {
        socket.emit("createRoom", roomName, (response: RoomResponseType) => {
          if (response.status === "ok") {
            handleSetInRoom(response.roomName);
          } else {
            handleError(response.status);
            throw new Error("Error creating room: " + response.status);
          }
        });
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
    <>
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
    </>
  );
};

export default CreateRoomBtnDialog;
