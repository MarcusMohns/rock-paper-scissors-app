import io from "socket.io-client";

// "undefined" means the URL will be computed from the `window.location` object
const URL: string | undefined =
  process.env.NODE_ENV === "production"
    ? window.location.origin
    : "http://localhost:3000";

export const socket = io(URL);
socket.on("connect", () => {
  console.log("Connected to the server");
});
