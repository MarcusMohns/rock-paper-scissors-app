import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { socket } from "./socketio/socket";
import CircularProgress from "@mui/material/CircularProgress";

const InfoBar = ({ isConnected }: { isConnected: boolean }) => {
  const infoStyles = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "40px",
  };
  return isConnected ? (
    <Box sx={infoStyles}>
      Connected
      <Button onClick={() => socket.io.engine.close()}>disconnect</Button>
    </Box>
  ) : (
    <Box sx={{ ...infoStyles, backgroundColor: "error.light" }}>
      Disconnected - Connecting
      <CircularProgress disableShrink size={16} color="inherit" />
    </Box>
  );
};

export default InfoBar;
