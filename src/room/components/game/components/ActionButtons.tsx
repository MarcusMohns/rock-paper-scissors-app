import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const Actions = () => {
  return (
    <Box sx={{ textAlign: "center", mt: 5 }}>
      <Stack direction={"row"} spacing={2}>
        <Button
          variant="contained"
          color="success"
          // onClick={leaveGame}
          size="large"
          sx={{ p: 3 }}
        >
          Rock
        </Button>
        <Button
          variant="contained"
          color="success"
          // onClick={leaveGame}
          size="large"
          sx={{ p: 3 }}
        >
          Paper
        </Button>
        <Button
          variant="contained"
          color="success"
          // onClick={leaveGame}
          size="large"
          sx={{ p: 3 }}
        >
          Scissor
        </Button>
      </Stack>
    </Box>
  );
};

export default Actions;
