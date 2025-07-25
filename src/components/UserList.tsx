import { useState, useEffect } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/Inbox";
import { socket } from "../socketio/socket.ts";
import type { UserType } from "../types.ts";
const UserList = ({ roomName }: { roomName: string }) => {
  const [users, setUsers] = useState<UserType[]>([]);

  useEffect(() => {
    socket.emit("fetchUsersInRoom", roomName, (users: UserType[]) => {
      setUsers(users);
    });

    socket.on("usersInRoom", (users: UserType[]) => {
      setUsers(users);
    });

    return () => {
      socket.off("usersInRoom");
    };
  }, [roomName]);

  return (
    <List>
      {users.map((user) => (
        <ListItem key={user.id} disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <InboxIcon />
            </ListItemIcon>
            <ListItemText primary={user.name} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

export default UserList;
