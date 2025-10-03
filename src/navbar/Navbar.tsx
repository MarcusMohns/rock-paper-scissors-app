import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import type { UserType } from "../types";
import UserSettingsPopover from "./components/UserSettingsPopover";

const Navbar = ({
  user,
  handleSetUser,
}: {
  user: UserType;
  handleSetUser: (user: UserType) => void;
}) => {
  return (
    <Box sx={{ flexGrow: 1 }} component={"nav"}>
      <AppBar
        position="static"
        sx={{ backgroundColor: "background.default", boxShadow: 0 }}
      >
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Rock Paper Scissors
          </Typography>
          <UserSettingsPopover user={user} handleSetUser={handleSetUser} />
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
