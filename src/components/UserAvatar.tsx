import Avatar from "@mui/material/Avatar";
import type { UserType } from "../types";
const UserAvatar = ({ user }: { user: UserType }) => {
  const username = user.name[0] ? user.name[0] : "???";
  return (
    <Avatar
      sx={{ bgcolor: user.color, color: "primary.contrastText" }}
      alt={user.name}
      aria-label={`${username} avatar`}
    >
      {username}
    </Avatar>
  );
};

export default UserAvatar;
