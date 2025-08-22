import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import { Typography, Zoom } from "@mui/material";
import Box from "@mui/material/Box";

type RockPaperScissor = "rock" | "paper" | "scissor" | null;

const RockPaperScissorToggles = () => {
  const [selected, setSelected] = useState<RockPaperScissor>(null);

  const handleRockPaperOrScissor = (
    event: React.MouseEvent<HTMLElement>,
    rockPaperOrScissor: RockPaperScissor
  ) => {
    setSelected(rockPaperOrScissor);
  };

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
        p: 2,
      }}
    >
      <ToggleButton
        value="rock"
        aria-label="rock"
        size="large"
        sx={{
          flexDirection: "column",
        }}
      >
        <Typography variant="subtitle2">Rock</Typography>
        <Box
          sx={{
            position: "relative",
            px: 1,
          }}
        >
          <img src="/images/rock.png" alt="Rock" />
        </Box>
        {selected === "rock" && (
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
        )}
      </ToggleButton>
      <ToggleButton
        value="paper"
        aria-label="paper"
        size="large"
        sx={{ flexDirection: "column" }}
      >
        <Typography variant="subtitle2">Paper</Typography>
        <Box
          sx={{
            position: "relative",
            px: 1,
          }}
        >
          <img src="/images/paper.png" alt="Paper" />
        </Box>
        {selected === "paper" && (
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
        )}
      </ToggleButton>
      <ToggleButton
        value="scissor"
        aria-label="scissors"
        size="large"
        sx={{ flexDirection: "column" }}
      >
        <Typography variant="subtitle2">Scissor</Typography>
        <Box
          sx={{
            position: "relative",
            px: 1,
          }}
        >
          <img src="/images/scissor.png" alt="Scissor" />
        </Box>
        {selected === "scissor" && (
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
        )}
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default RockPaperScissorToggles;
