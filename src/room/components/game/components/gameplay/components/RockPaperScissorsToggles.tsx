import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import CheckIcon from "@mui/icons-material/Check";
import { Typography, Zoom } from "@mui/material";
import Box from "@mui/material/Box";
import type { RockPaperScissor, UserType } from "../../../../../../types";
import { handleRegisterMove } from "../../../gameSocketHandlers";
import { useState } from "react";

type RockPaperScissorsToggleProps = {
  display: boolean;
  gameName: string;
  user: UserType;
};

const RockPaperScissorsToggle = ({
  gameName,
  display,
  user,
}: RockPaperScissorsToggleProps) => {
  const [selected, setSelected] = useState<RockPaperScissor>("none");

  const handleRockPaperOrScissor = (
    event: React.MouseEvent<HTMLElement>,
    rockPaperOrScissor: RockPaperScissor
  ) => {
    handleRegisterMove(gameName, selected, user);
    setSelected(rockPaperOrScissor);
  };

  const StyledCheckIcon = () => (
    <Zoom in>
      <CheckIcon
        sx={{
          color: "success.main",
          position: "absolute",
          bottom: 5,
          right: 5,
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
        px: 4,
      }}
    >
      <Typography variant="subtitle2">{value}</Typography>
      <Box
        sx={{
          position: "relative",
        }}
      >
        <img src={`/images/${value}.png`} alt={value} width={75} height={75} />
      </Box>
      {selected === value && <StyledCheckIcon />}
    </ToggleButton>
  );

  return (
    <ToggleButtonGroup
      value={selected}
      exclusive
      onChange={handleRockPaperOrScissor}
      aria-label="rock paper scissors"
      sx={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Zoom in={display} timeout={300}>
        {StyledToggleButton("rock")}
      </Zoom>
      <Zoom in={display} timeout={500}>
        {StyledToggleButton("paper")}
      </Zoom>
      <Zoom in={display} timeout={700}>
        {StyledToggleButton("scissors")}
      </Zoom>
    </ToggleButtonGroup>
  );
};

export default RockPaperScissorsToggle;
