import React, { useState, useContext } from "react";
import { socket } from "../../../socketio/socket";
import { UserContext } from "../../../Context";
import Box from "@mui/material/Box";
import Input from "@mui/material/Input";
// import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const ChatForm = ({ room }: { room: string }) => {
  const user = useContext(UserContext);

  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    socket.emit(
      // TODO add timeout
      room,
      { username: user.name, message: value, date: new Date().toDateString() },
      (response: { status: "ok" | "error" }) => {
        if (response.status === "ok") {
          setIsLoading(false);
          setError(false);
        } else if (response.status === "error") {
          setIsLoading(false);
          setError(true);
        }
      }
    );
    setValue("");
  }

  return (
    <Box component="form" onSubmit={onSubmit} noValidate autoComplete="off">
      <Input
        sx={{
          borderRadius: "4px",
          padding: "8px",
          backgroundColor: "secondary.main",
        }}
        type="text"
        placeholder="Type your message here..."
        disableUnderline
        error={error}
        fullWidth
        defaultValue="message"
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

export default ChatForm;
