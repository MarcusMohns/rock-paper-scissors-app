import UserList from "../../components/UserList";
import { useState } from "react";

import Box from "@mui/material/Box";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import type { UserType } from "../../types";

const UserListPopover = ({ usersInRoom }: { usersInRoom: UserType[] }) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "flex-end",
      }}
    >
      <Box className="chat-and-users">
        <Button
          aria-describedby={id}
          variant="contained"
          onClick={handleClick}
          sx={{
            m: 1,
          }}
        >
          <SupervisedUserCircleIcon /> ({usersInRoom.length})
        </Button>
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
        >
          <UserList usersState={usersInRoom} />
        </Popover>
      </Box>
    </Box>
  );
};

export default UserListPopover;
