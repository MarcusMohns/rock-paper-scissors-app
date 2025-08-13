import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

const MainMenu = ({ joinLobby }: { joinLobby: () => void }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        mt: 5,
        minHeight: "100vh",
        grow: 1,
      }}
    >
      <Typography variant="h2">Main Menu</Typography>
      <Stack
        direction="column"
        spacing={2}
        sx={{ display: "flex", alignItems: "center", mt: 5 }}
      >
        <Button
          onClick={joinLobby}
          color="info"
          variant="outlined"
          size="large"
        >
          Enter Lobby
        </Button>
        <Button color="info" variant="outlined" size="large" disabled>
          Matchmaking
        </Button>
      </Stack>
    </Box>
  );
};

export default MainMenu;
