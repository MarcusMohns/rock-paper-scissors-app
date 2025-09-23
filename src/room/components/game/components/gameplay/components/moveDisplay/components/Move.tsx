import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

type MoveProps = {
  playerChoice: string;
};

const Move = ({ playerChoice }: MoveProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minWidth: "75px",
        bgcolor: "background.paper",
        p: 1,
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <img
        src={`/images/${playerChoice}.png`}
        alt={playerChoice}
        width={50}
        height={50}
      />
      <Typography variant="subtitle2">{playerChoice}</Typography>
    </Box>
  );
};

export default Move;
