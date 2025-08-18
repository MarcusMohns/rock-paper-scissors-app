import { Typography } from "@mui/material";
import Box from "@mui/material/Box";

const Footer = () => {
  return (
    <Box
      component={"footer"}
      sx={{
        height: "100px",
        width: "100%",
        backgroundColor: "background.default",
        textAlign: { xs: "center", md: "start" },
        p: 15,
      }}
    >
      <Typography variant="subtitle2">
        Made by @Marcusmohns using SocketIo and React
      </Typography>
    </Box>
  );
};

export default Footer;
