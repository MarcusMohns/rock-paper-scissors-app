import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";

const CombatLog = ({ log }: { log: string[] }) => {
  return (
    <List>
      {log.map((entry, idx) => (
        <ListItem key={`${entry}-${idx}`}>
          <ListItemText
            primary={<Typography variant="caption">{entry}</Typography>}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default CombatLog;
