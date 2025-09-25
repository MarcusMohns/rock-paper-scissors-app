import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

type PlayerResultProps = {
  playerName: string;
  playerMoves: string[];
  playerScore: number;
};

const PlayerResult = ({
  playerName,
  playerMoves,
  playerScore,
}: PlayerResultProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack direction="row" spacing={1}>
        <Typography
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "50px",
          }}
        >
          {playerName}
        </Typography>
        :{playerScore}
      </Stack>
      <Stack direction="row" spacing={1}>
        {playerMoves.map((move, idx) => (
          <Box key={`${playerName}-${move}-${idx}`}>
            <img
              src={`/images/${move}.png`}
              alt={move}
              width={50}
              height={50}
            />
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default PlayerResult;
