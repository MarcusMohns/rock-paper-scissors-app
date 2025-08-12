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
          <ListItem key={user.id} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <Avatar
                  sx={{ bgcolor: user.color, color: "primary.contrastText" }}
                >
                  {user.name[0]}
                </Avatar>
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="body1" fontSize={16}>
                    {user.name}
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" fontSize={12}>
                    {user.id}
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};

export default UserList;
