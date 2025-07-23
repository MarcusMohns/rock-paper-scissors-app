import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import type { UserType } from "../types";

const Navbar = ({ user }: { user: UserType }) => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Rock Paper Scissors
          </Typography>
          <Typography variant="h5" sx={{ mr: 0.5 }}>
            {" "}
            {user.name}
          </Typography>

          <AccountCircleIcon sx={{ color: "secondary.dark" }} />
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
