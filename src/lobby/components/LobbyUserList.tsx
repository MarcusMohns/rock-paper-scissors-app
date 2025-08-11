import UserList from "../../components/UserList";
import Box from "@mui/material/Box";
import type { UserType } from "../../types";
import Typography from "@mui/material/Typography";

const LobbyUserList = ({ usersInLobby }: { usersInLobby: UserType[] }) => {
  return (
    <Box
      sx={{
        minHeight: "70vh",
        minWidth: { xs: "30%", md: "30%" },
        maxWidth: "40%",
        px: 2,
        borderRadius: 2,
        ml: 2,
        backgroundColor: "primary.main",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        Users
      </Typography>
      <UserList usersState={usersInLobby} />
    </Box>
  );
};

export default LobbyUserList;
