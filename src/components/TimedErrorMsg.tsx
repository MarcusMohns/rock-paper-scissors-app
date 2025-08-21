import { useEffect } from "react";
import Typography from "@mui/material/Typography";
import Collapse from "@mui/material/Collapse";

interface props {
  message: string;
  status: boolean;
  timer: number;
  handleSetError: (error: { status: boolean; message: string }) => void;
}

const TimedErrorMsg = ({ message, status, timer, handleSetError }: props) => {
  useEffect(() => {
    if (!status) return;
    const timerId = setTimeout(
      () => handleSetError({ status: false, message }),
      timer
    );
    return () => clearTimeout(timerId);
  }, [message, status, timer, handleSetError]);

  return (
    <Collapse in={status}>
      <Typography color="error" variant="subtitle2">
        {message}
      </Typography>
    </Collapse>
  );
};

export default TimedErrorMsg;
