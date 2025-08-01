import { createContext } from "react";

export const UserContext = createContext({
  name: "unnamed",
  id: "12345",
  socketId: "",
  color: "red",
  themePreference: "light",
});
