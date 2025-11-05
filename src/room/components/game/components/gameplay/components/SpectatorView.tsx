import Zoom from "@mui/material/Zoom";
import Typography from "@mui/material/Typography";
type props = {
  status: string;
};
const SpectatorView = ({ status }: props) => {
  return (
    <div>
      {status === "waiting" && (
        <Zoom in>
          <Typography>Waiting for game to start...</Typography>
        </Zoom>
      )}
      {status === "playing" && (
        <Zoom in>
          <Typography>Game is in progress!</Typography>
        </Zoom>
      )}
    </div>
  );
};

export default SpectatorView;
