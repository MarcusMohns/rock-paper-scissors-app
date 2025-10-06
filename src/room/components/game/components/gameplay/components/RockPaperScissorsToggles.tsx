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
      size="large"
      sx={{
        display: "flex",
        minWidth: { xs: "100px", sm: "150px" },
        minHeight: { xs: "50px", sm: "60px" },
        p: 1,
        px: { xs: 0, sm: 2 },
        flexDirection: { xs: "column", sm: "row" },
        alignItems: "center",
        justifyContent: "center",
        border: selected === value ? "2px solid #000" : "2px solid transparent",
      }}
    >
      <Typography variant="subtitle2">{value}</Typography>
      <img src={`/images/${value}.png`} alt={value} width={30} height={30} />
    </Button>
  );

  return (
    <Box
      aria-label="rock paper scissors"
      sx={{
        position: { sm: "static", xs: "fixed" }, // "fixed",
        backgroundColor: { sm: "background.paper", xs: "secondary.dark" }, //"background.paper",
        zIndex: 1,
        bottom: 0,
        display: display ? "flex" : "none",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        border: "none",
        p: 2,
        gap: 3,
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
