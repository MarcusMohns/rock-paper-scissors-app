import { gamesSocket } from "../../../socketio/socket";
import type { SetSocketDataResponse } from "../../../types";

export const handleResetGame = (gameName: string) => {
  gamesSocket.emit("resetGame", gameName, (response: SetSocketDataResponse) => {
    if (response.status === "ok") {
      console.log("Game reset!");
    } else {
      console.error(response.status);
    }
  });
};
// TODO REMOVE HANDLERSET GAME
// export const handleSubmitChoice = (
//   gameName: string,
//   selected: string | null,
//   user: UserType
// ) => {
//   gamesSocket.emit(
//     "submitChoice",
//     gameName,
//     selected,
//     user,
//     (response: SetSocketDataResponse) => {
//       if (response.status === "ok") {
//         console.log("Move registered! :)");
//       } else {
//         console.log("move was not registered ");
//         console.error(response.status);
//       }
//     }
//   );
// };
