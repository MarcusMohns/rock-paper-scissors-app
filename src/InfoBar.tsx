import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { socket } from "./socketio/socket";

const InfoBar = ({ isConnected }: { isConnected: boolean }) => {
  return isConnected ? (
    <Box
      sx={{
        backgroundColor: "info",
      }}
    >
      Connected
      <Button onClick={() => socket.io.engine.close()}>disconnect</Button>
    </Box>
  ) : (
    <Box
      sx={{
        backgroundColor: "error.dark",
      }}
    >
      Disconnected
      <Button
        onClick={() => socket.connect()}
        color="info"
        variant="text"
        size="small"
      >
        connect
      </Button>
    </Box>
  );
};

export default InfoBar;
