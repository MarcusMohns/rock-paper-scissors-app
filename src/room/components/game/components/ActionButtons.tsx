import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const Actions = () => {
  return (
    <Box sx={{ textAlign: "center", mt: 5 }}>
      <Stack direction={"row"} spacing={2}>
        <Button
          variant="outlined"
          color="primary"
          // onClick={leaveGame}
          size="large"
        >
          Ready up!
        </Button>
      </Stack>
    </Box>
  );
};

export default Actions;
