import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import type { UserType } from "../types.ts";
import { Typography } from "@mui/material";
import Avatar from "@mui/material/Avatar";

const UserList = ({ usersState }: { usersState: UserType[] }) => {
  return (
    <List>
      {usersState.length === 0 && <Typography>No users</Typography>}
      {usersState.map((user) => {
        return (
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
        );
      })}
    </List>
  );
};

export default UserList;
