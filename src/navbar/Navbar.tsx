import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import type { UserType } from "../types";
import UserSettingsDrawer from "./components/UserSettingsDrawer";

const Navbar = ({
  user,
  handleSetUser,
}: {
  user: UserType;
  handleSetUser: (user: UserType) => void;
}) => {
  return (
    <Box sx={{ flexGrow: 1, width: "100%" }} component={"nav"}>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "background.paper",
          boxShadow: 1,
        }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Rock Paper Scissors
          </Typography>
          <UserSettingsDrawer user={user} handleSetUser={handleSetUser} />
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
