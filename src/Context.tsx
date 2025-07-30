import { createContext } from "react";
export const UserContext = createContext({
  name: "unnamed",
  id: "",
  socketId: "",
  color: "red",
  themePreference: "light",
});
