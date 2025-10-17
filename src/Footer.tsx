import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { memo } from "react";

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
        <a href="https://www.svgbackgrounds.com/set/free-svg-backgrounds-and-patterns/">
          Free SVG Backgrounds and Patterns by SVGBackgrounds.com Style me :)
          icons8 as well
        </a>
      </Typography>
    </Box>
  );
};

export default memo(Footer);
