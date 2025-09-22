import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { List, ListItem, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import SubjectIcon from "@mui/icons-material/Subject";

const CombatLog = ({ log }: { log: string[] }) => {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  // Make combat log a dialog
  // and display previous round results in a more appealing way
  return (
    <>
      <Button
        variant="outlined"
        color="info"
        onClick={handleClickOpen}
        endIcon={<SubjectIcon />}
      >
        Combat Log
      </Button>
      <Dialog
        maxWidth="sm"
        fullWidth
        open={open}
        onClose={handleClose}
        aria-labelledby="combat-log-dialog-title"
        aria-describedby="combat-log-dialog-description"
        slotProps={{
          paper: {
            sx: {
              bgcolor: "background.default",
            },
          },
        }}
      >
        <DialogTitle id="combat-log-dialog-title">
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography
              variant="h6"
              sx={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <SubjectIcon /> Combat Log
            </Typography>
            <Button onClick={handleClose} color="info">
              x
            </Button>
          </Box>
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="combat-log-dialog-description">
            {log.length === 0 && (
              <Typography variant="overline">No records found</Typography>
            )}
            <List
              sx={{
                width: "100%",
              }}
            >
              {log.map((logItem, index) => (
                <ListItem
                  divider
                  key={` ${logItem + index}`}
                  sx={{
                    display: "flex",
                    width: "100%",
                    borderRadius: 1,
                    textAlign: "center",
                    justidyContent: "center",
                    bgcolor: "background.paper",
                  }}
                >
                  - {logItem}
                </ListItem>
              ))}
            </List>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="info" autoFocus>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CombatLog;
