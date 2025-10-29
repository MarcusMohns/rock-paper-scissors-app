import Avatar from "@mui/material/Avatar";
import type { UserType } from "../types";
const UserAvatar = ({ user }: { user: UserType }) => {
  return (
    <Avatar
      sx={{ bgcolor: user.color, color: "primary.contrastText" }}
      alt={user.name}
    >
      {user.name[0] ? user.name[0] : "??"}
    </Avatar>
  );
};

export default UserAvatar;
