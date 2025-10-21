import { createContext } from "react";
import type { UserType } from "./types";

export const UserContext = createContext<{
  user: UserType;
  handleSetUser: (user: UserType) => void;
}>({
  user: {
    name: "unnamed",
    id: "12345",
    socketId: "",
    color: "red",
    themePreference: "dark",
  },
  handleSetUser: () => {},
});
