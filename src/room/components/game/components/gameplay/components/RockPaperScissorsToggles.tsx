import { Typography, Zoom } from "@mui/material";
import Box from "@mui/material/Box";
import type {
  RockPaperScissor,
  RoundHistoryType,
} from "../../../../../../types";
import { useEffect, useState, memo } from "react";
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
        display: display ? "flex" : "none",
        width: { xs: "100px", sm: "150px" },
        height: { xs: "50px", sm: "60px" },
        m: { xs: 1, sm: 2 },
        px: { xs: 0, sm: 2 },
        flexDirection: { xs: "column", sm: "row" },
        alignItems: "center",
        justifyContent: "center",
        border: selected === value ? "2px solid #666" : "2px solid transparent",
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
        display: "flex",
        position: { sm: "static", xs: "fixed" }, // "fixed",
        backgroundColor: { sm: "primary.dark", xs: "primary.light" }, //"background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
        zIndex: 1,
        bottom: 0,
        justifyContent: "space-around",
        alignItems: "center",
        width: "100%",
        height: { xs: "100px", sm: "75px" },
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

export default memo(RockPaperScissorsToggle);
