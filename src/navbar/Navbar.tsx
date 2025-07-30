import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import { useState } from "react";

import type { UserType } from "../types";

const Navbar = ({
  user,
  handleSetUser,
}: {
  user: UserType;
  handleSetUser: (user: UserType) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const [userMenuState, setUserMenuState] = useState({
    name: user.name,
    id: user.id,
    socketId: user.socketId,
    color: user.color,
    themePreference: user.themePreference,
  });

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
    handleSetUser(userMenuState);
  };
  const open = Boolean(anchorEl);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Rock Paper Scissors
          </Typography>

          <Button
            aria-describedby={"popover"}
            variant="text"
            color="info"
            onClick={handleClick}
            sx={{
              textTransform: "none",
            }}
          >
            <Typography variant="h5" sx={{ mr: 0.5 }}>
              {user.name}
            </Typography>

            <Avatar sx={{ bgcolor: user.color }}>{user.name[0]}</Avatar>
          </Button>
          <Popover open={open} anchorEl={anchorEl} onClose={handleClose}>
            <Box sx={{ p: 2, minHeight: "400px" }}>
              <TextField
                id="outlined-required"
                color="info"
                label="Name"
                value={userMenuState.name}
                onChange={(e) =>
                  setUserMenuState({ ...userMenuState, name: e.target.value })
                }
                spellCheck={false}
              />
            </Box>
          </Popover>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
