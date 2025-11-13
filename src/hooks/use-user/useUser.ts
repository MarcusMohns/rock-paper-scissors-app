import { useState, useCallback, useEffect } from "react";
import { socket } from "../../socketio/socket";
import type { UserType } from "../../types";
import { defaultUser } from "../../store";

export const useUser = () => {
  const [user, setUser] = useState<UserType>({ ...defaultUser });
  const [isConnected, setIsConnected] = useState<boolean>(socket.connected);

  const handleSetUser = useCallback((user: UserType) => {
    socket.emit("setUser", user, (response: UserType) => {
      localStorage.setItem("user", JSON.stringify(response));
      setUser(response);
    });
  }, []);

  useEffect(() => {
    const onConnect = () => {
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        handleSetUser(response);
      });
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
    };
  }, [user, handleSetUser]);

  useEffect(() => {
    // Sometimes socketIO doesn't emit the connect event to client (page reload, history navigation)
    if (socket.connected && !isConnected) {
      // Check if socket is ACTUALLY connected and if isConnected is false,
      // if it is, none of the onConnect operations have been called so do it here
      setIsConnected(true);
      socket.emit("connected", user, (response: UserType) => {
        handleSetUser(response);
      });
    }
  }, [isConnected, user, handleSetUser]);

  const updateGameStats = useCallback(
    (outcome: "win" | "loss") => {
      const stats = {
        ...user.stats,
        wins: outcome === "win" ? user.stats.wins + 1 : user.stats.wins,
        losses: outcome === "loss" ? user.stats.losses + 1 : user.stats.losses,
        rating:
          outcome === "win"
            ? user.stats.rating + 25
            : user.stats.rating > 0
            ? // If rating is already 0, don't decrease it
              user.stats.rating - 25
            : user.stats.rating,
      };
      handleSetUser({ ...user, stats });
      localStorage.setItem("user", JSON.stringify({ ...user, stats }));
    },
    [user, handleSetUser]
  );

  return { user, handleSetUser, updateGameStats, isConnected };
};
