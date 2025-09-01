import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import { Typography, Zoom } from "@mui/material";
import Box from "@mui/material/Box";

type RockPaperScissor = "rock" | "paper" | "scissor" | null;

const RockPaperScissorToggles = ({ display }: { display: boolean }) => {
  const [selected, setSelected] = useState<RockPaperScissor>(null);

  const handleRockPaperOrScissor = (
    event: React.MouseEvent<HTMLElement>,
    rockPaperOrScissor: RockPaperScissor
  ) => {
    setSelected(rockPaperOrScissor);
  };

  const StyledCheckIcon = () => (
    <Zoom in>
      <CheckIcon
        sx={{
          color: "success.main",
          position: "absolute",
          bottom: 0,
          right: 0,
        }}
        fontSize="large"
      />
    </Zoom>
  );

  const StyledToggleButton = (value: string) => (
    <ToggleButton
      value={value}
      aria-label={value}
      size="large"
      sx={{
        flexDirection: "column",
      }}
    >
      <Typography variant="subtitle2">{value}</Typography>
      <Box
        sx={{
          position: "relative",
          px: 1,
        }}
      >
        <img src={`/images/${value}.png`} alt={value} />
      </Box>
      {selected === value && <StyledCheckIcon />}
    </ToggleButton>
  );

  return (
    <ToggleButtonGroup
      value={selected}
      exclusive
      onChange={handleRockPaperOrScissor}
      aria-label="rock paper scissor"
      sx={{
        display: "flex",
        justifyContent: "center",
        m: 2,
        mt: "auto",
      }}
    >
      <Zoom in={display} timeout={300}>
        {StyledToggleButton("rock")}
      </Zoom>
      <Zoom in={display} timeout={500}>
        {StyledToggleButton("paper")}
      </Zoom>
      <Zoom in={display} timeout={700}>
        {StyledToggleButton("scissor")}
      </Zoom>
    </ToggleButtonGroup>
  );
};

export default RockPaperScissorToggles;
