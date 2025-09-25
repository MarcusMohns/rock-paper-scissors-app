import { Typography, Zoom } from "@mui/material";
import Box from "@mui/material/Box";
import type {
  RockPaperScissor,
  RoundHistoryType,
} from "../../../../../../types";
import { useEffect, useState } from "react";
import Button from "@mui/material/Button";

type RockPaperScissorsToggleProps = {
  display: boolean;
  handleSubmitChoice: (selected: string | null) => void;
  history: RoundHistoryType[];
};

const RockPaperScissorsToggle = ({
  display,
  handleSubmitChoice,
  history,
}: RockPaperScissorsToggleProps) => {
  const [selected, setSelected] = useState<RockPaperScissor>("none");

  const handleRockPaperOrScissor = (rockPaperOrScissor: RockPaperScissor) => {
    setSelected(rockPaperOrScissor);
    handleSubmitChoice(rockPaperOrScissor);
  };

  useEffect(() => {
    // Every time history changes (there is a new round), reset selected
    setSelected("none");
  }, [history]);

  const StyledToggleButton = (value: string) => (
    <Button
      value={value}
      aria-label={value}
      disabled={selected !== "none"}
      onClick={() => handleRockPaperOrScissor(value as RockPaperScissor)}
      name={value}
      color="secondary"
      variant="contained"
      sx={{
        display: "flex",
        minWidth: "150px",
        border: selected === value ? "2px solid #000" : "2px solid transparent",
      }}
      endIcon={
        <img src={`/images/${value}.png`} alt={value} width={50} height={50} />
      }
    >
      <Typography variant="subtitle2">{value}</Typography>
    </Button>
  );

  return (
    <Box
      aria-label="rock paper scissors"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        minWidth: "500px",
        border: "none",
        p: 2,
        gap: 3,
        borderTop: "2px solid",
        borderColor: "divider",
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
    </Box>
  );
};

export default RockPaperScissorsToggle;
