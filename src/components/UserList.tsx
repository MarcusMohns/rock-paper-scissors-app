import { useState, useEffect } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/Inbox";
import { socket } from "../socketio/socket.ts";
import type { UserType } from "../types.ts";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

const UserList = ({ roomName }: { roomName: string }) => {
  const [usersState, setUsersState] = useState<UserType[]>([]);

  useEffect(() => {
    socket.on("updateUserList", (users: UserType[]) => {
      setUsersState(users);
    });

    return () => {
      socket.off("updateUserList");
    };
  }, [roomName]);

  return (
    <Box
      sx={{
        minHeight: "88vh",
        p: 2,
        borderRadius: 2,
        boxShadow: 1,
      }}
    >
      <Typography variant="h6" sx={{}}>
        Users in {roomName}
      </Typography>
      <List>
        {usersState.map((user) => (
          <ListItem
            key={user.id}
            disablePadding
            sx={{ backgroundColor: "background.paper", borderRadius: 2, mb: 1 }}
          >
            <ListItemButton>
              <ListItemIcon>
                <InboxIcon />
              </ListItemIcon>
              <ListItemText primary={user.name} secondary={user.id} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default UserList;
