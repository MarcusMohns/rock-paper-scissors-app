import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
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
    // check if user and userMenuState are the same
    if (JSON.stringify(user) !== JSON.stringify(userMenuState))
      handleSetUser(userMenuState);
  };
  const open = Boolean(anchorEl);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{ backgroundColor: "background.paper", boxShadow: 0 }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Rock Paper Scissors
          </Typography>

          <Button
            aria-describedby={"popover"}
            variant="text"
            color="inherit"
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
            <Box
              sx={{
                p: 2,
                minHeight: "400px",
                backgroundColor: "background.paper",
              }}
            >
              <TextField
                id="outlined-required"
                label="Name"
                color="info"
                value={userMenuState.name}
                onChange={(e) =>
                  setUserMenuState({ ...userMenuState, name: e.target.value })
                }
                spellCheck={false}
              />
              <Box>
                <Typography variant="subtitle2">Theme</Typography>
                <ToggleButtonGroup
                  value={userMenuState.themePreference}
                  exclusive
                  onChange={(e, newThemePreference) =>
                    setUserMenuState({
                      ...userMenuState,
                      themePreference: newThemePreference,
                    })
                  }
                  aria-label="Theme"
                >
                  <ToggleButton value="dark">Dark</ToggleButton>
                  <ToggleButton value="light">Light</ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Box>
          </Popover>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
