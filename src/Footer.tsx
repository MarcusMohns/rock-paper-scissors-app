import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { memo } from "react";
import Link from "@mui/material/Link";

const Footer = () => {
  return (
    <Box
      component={"footer"}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        justifyContent: "space-between",
        height: "100px",
        width: "100%",
        textAlign: { xs: "center", md: "start" },
        backgroundColor: "transparent",
        p: 10,
      }}
    >
      <Typography
        variant="subtitle2"
        sx={{
          boxShadow: { xs: 0, sm: 5 },
          width: "max-content",
          p: { xs: 0, sm: 1 },
          px: { xs: 0, sm: 2 },
          borderRadius: 3,
          backgroundColor: { xs: "none", sm: "background.paper" },
        }}
      >
        Made by @Marcusmohns using SocketIo and React
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: "center",
          boxShadow: { xs: 0, sm: 5 },
          width: "max-content",
          p: { xs: 0, sm: 1 },
          px: { xs: 0, sm: 2 },
          borderRadius: 3,
          backgroundColor: { xs: "none", sm: "background.paper" },
        }}
      >
        Icons by
        <Link
          href="https://icons8.com/"
          variant="body2"
          target="_blank"
          rel="noopener"
          color="inherit"
          sx={{ mx: 0.5 }}
        >
          icons8
        </Link>
        &
        <Link
          href="https://www.svgrepo.com/"
          variant="body2"
          target="_blank"
          rel="noopener"
          color="inherit"
          sx={{ mx: 0.5 }}
        >
          svgrepo
        </Link>
      </Box>
    </Box>
  );
};

export default memo(Footer);
