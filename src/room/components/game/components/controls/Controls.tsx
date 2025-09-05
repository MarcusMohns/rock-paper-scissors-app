import RockPaperScissorToggle from "./components/RockPaperScissorToggle";
import ActionButtons from "./components/ActionButtons";
import Stack from "@mui/material/Stack";

type ControlsProps = {
  display: boolean;
  gameName: string;
};

const Controls = ({ display, gameName }: ControlsProps) => {
  return (
    <Stack>
      <RockPaperScissorToggle display={display} />
      <ActionButtons display={display} gameName={gameName} />
    </Stack>
  );
};

export default Controls;
