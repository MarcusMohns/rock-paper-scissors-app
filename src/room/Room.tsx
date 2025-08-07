import Box from "@mui/material/Box";
import RoomChat from "./components/RoomChat.tsx";
import RoomUserList from "./components/RoomUserList.tsx";
import type { UserType } from "../types.ts";

type RoomType = {
  roomName: string;
  initialUserState: UserType[];
};

const Room = ({ roomName, initialUserState }: RoomType) => {
  return (
    <Box
      className="lobby"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: "100%",
        justifyContent: "center",
        p: { xs: 0, sm: 2, md: 5 },
        gap: { xs: 2, lg: 20 },
        backgroundImage: "url('images/pattern.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1>{roomName}</h1>
      <RoomChat roomName={roomName} />
      <RoomUserList initialUserState={initialUserState} />
    </Box>
  );
};

export default Room;
