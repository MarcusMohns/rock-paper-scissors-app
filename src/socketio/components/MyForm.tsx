import React, { useState } from "react";
import { socket } from "../socket";
// import { on } from "events";

export function MyForm() {
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // setIsLoading(true);

    socket.emit("chatMessage", value, (response: string) => {
      console.log("Server response:", response);
    });
    setValue("");
  }

  return (
    <form onSubmit={onSubmit}>
      <input onChange={(e) => setValue(e.target.value)} value={value} />
      <button type="submit" disabled={isLoading}>
        Submit
      </button>
    </form>
  );
}
