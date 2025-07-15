import React, { useState } from "react";
import { socket } from "../socket";
// import { on } from "events";

export function MyForm() {
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    socket.emit(
      // TODO add timeout
      "chatMessage",
      value,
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
    <form onSubmit={onSubmit}>
      <input onChange={(e) => setValue(e.target.value)} value={value} />
      <div>{error && "Error sending your message"}</div>
      <button type="submit" disabled={isLoading}>
        Submit
      </button>
    </form>
  );
}
