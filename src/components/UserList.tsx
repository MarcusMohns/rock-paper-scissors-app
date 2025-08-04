import { useState, useEffect } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { socket } from "../socketio/socket.ts";
import type { UserType } from "../types.ts";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import Avatar from "@mui/material/Avatar";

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
        minHeight: "70vh",
        minWidth: { xs: "30%", md: "30%" },
        maxWidth: "40%",
        textAlign: "center",
        borderRadius: 2,
        ml: 2,
        backgroundColor: "primary.main",
      }}
    >
      <Typography variant="h6">Chatters</Typography>
      <List>
        {usersState.length === 0 && <Typography>No users</Typography>}
        {usersState.map((user) => (
          <ListItem key={user.id} disablePadding sx={{ mb: 1 }}>
            <ListItemButton>
              <ListItemIcon>
                <Avatar
                  sx={{ bgcolor: user.color, color: "primary.contrastText" }}
                >
                  {user.name[0]}
                </Avatar>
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
