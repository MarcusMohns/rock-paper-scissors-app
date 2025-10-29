import React, { useState, useContext } from "react";
import { socket } from "../../../socketio/socket";
import { UserContext } from "../../../Context";
import Box from "@mui/material/Box";
import Input from "@mui/material/Input";
// import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const ChatInput = ({ roomName }: { roomName: string }) => {
  const { user } = useContext(UserContext);
  const MAX_LEN = 255;
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(true);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const trimmed = value.trim();
    if (trimmed.length > MAX_LEN || !trimmed) {
      setError(true);
      setIsLoading(false);
      return;
    }

    socket.emit(
      "chatMessage",
      {
        user,
        message: value,
        date: new Date().toUTCString(),
        room: roomName,
      },
      (response: { status: "ok" | "error" }) => {
        if (response.status === "ok") {
          setIsLoading(false);
          setError(false);
        } else {
          setIsLoading(false);
          setError(true);
        }
      }
    );
    setValue("");
  }

  return (
    <Box component="form" onSubmit={onSubmit} noValidate sx={{ mt: "auto" }}>
      <Input
        spellCheck="false"
        type="text"
        error={error}
        placeholder="Type your message here..."
        disableUnderline
        fullWidth
        endAdornment={
          <Button
            variant="text"
            type="submit"
            disabled={isLoading}
            color="info"
            size="small"
          >
            Send
          </Button>
        }
        onChange={(e) => setValue(e.target.value)}
        value={value}
      />
    </Box>
  );
};

export default ChatInput;
