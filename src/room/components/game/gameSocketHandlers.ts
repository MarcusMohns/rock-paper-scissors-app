import { gamesSocket } from "../../../socketio/socket";
import type { UserType, SetSocketDataResponse } from "../../../types";

export const handleStartGame = (gameName: string) => {
  gamesSocket.emit("startGame", gameName, (response: SetSocketDataResponse) => {
    if (response.status === "ok") {
      console.log("Game Started!");
    } else {
      console.error(response.status);
    }
  });
};

export const handleLoseGame = (gameName: string, user: UserType) => {
  gamesSocket.emit(
    "loseGame",
    gameName,
    user,
    (response: SetSocketDataResponse) => {
      if (response.status === "ok") {
        console.log("Game reset!");
      } else {
        console.error(response.status);
      }
    }
  );
};

export const handleResetGame = (gameName: string) => {
  gamesSocket.emit("resetGame", gameName, (response: SetSocketDataResponse) => {
    if (response.status === "ok") {
      console.log("Game reset!");
    } else {
      console.error(response.status);
    }
  });
};

export const handleSubmitChoice = (
  gameName: string,
  selected: string | null,
  user: UserType
) => {
  gamesSocket.emit(
    "submitChoice",
    gameName,
    selected,
    user,
    (response: SetSocketDataResponse) => {
      if (response.status === "ok") {
        console.log("Move registered! :)");
      } else {
        console.log("move was not registered ");
        console.error(response.status);
      }
    }
  );
};
