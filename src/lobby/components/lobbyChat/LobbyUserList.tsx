import UserList from "../../../components/UserList";
import Box from "@mui/material/Box";
import type { UserType } from "../../../types";
import Typography from "@mui/material/Typography";

const LobbyUserList = ({ usersInLobby }: { usersInLobby: UserType[] }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: { xs: "50vh", lg: "70vh" }, //"70vh",
        minWidth: { xs: "30%", lg: "30%" },
        maxWidth: { xs: "100%", lg: "30%" },
        px: { xs: 0, lg: 2 },
        borderRadius: 2,
        ml: { xs: 0, lg: 2 },
        mt: { xs: 2, lg: 0 },
        backgroundColor: { xs: "background.paper", lg: "primary.main" },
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
