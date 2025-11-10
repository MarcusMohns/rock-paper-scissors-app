import { useState, useCallback } from "react";
import { socket } from "../socketio/socket";
import type { UserType } from "../types";
import { defaultUser } from "../store";

export const useUser = () => {
  const [user, setUser] = useState<UserType>({ ...defaultUser });

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => {
      localStorage.setItem("user", JSON.stringify(response));
      setUser(response);
    });
  }, []);

  const updateGameStats = useCallback(
    (outcome: "win" | "loss") => {
      const stats = {
        ...user.stats,
        wins: outcome === "win" ? user.stats.wins + 1 : user.stats.wins,
        losses: outcome === "loss" ? user.stats.losses + 1 : user.stats.losses,
        rating:
          outcome === "win" ? user.stats.rating + 25 : user.stats.rating - 25,
      };
      console.log(stats);
      handleSetUser({ ...user, stats });
      localStorage.setItem("user", JSON.stringify({ ...user, stats }));
    },
    [user, handleSetUser]
  );

  return { user, handleSetUser, updateGameStats };
};
