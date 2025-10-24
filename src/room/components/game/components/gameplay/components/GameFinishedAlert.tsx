import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { useState } from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import type { GameStateType } from "../../../../../../types";
import Zoom from "@mui/material/Zoom";

const GameFinishedAlert = ({
  gameState,
  userId,
}: {
  gameState: GameStateType;
  userId: string;
}) => {
  const [open, setOpen] = useState(true);
  const handleClose = () => setOpen(false);
  if (!gameState.winner) return null;
  return (
    <Modal
      disableScrollLock={true}
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "90%", lg: "600px" },
        }}
      >
        <Zoom
          in={true}
          style={{
            transitionDelay: "500ms",
          }}
        >
          <Box
            sx={{
              p: 2,
              bgcolor: "background.paper",
              boxShadow: 2,
              borderRadius: 2,
              maxHeight: "80vh",
              overflowY: "auto",
            }}
          >
            <Stack
              direction="row"
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography
                id="modal-modal-title"
                variant="h4"
                component="h2"
                sx={{
                  textTransform: "uppercase",
                }}
              >
                {gameState.winner === "draw"
                  ? "Draw!"
                  : gameState.winner.id === userId
                  ? "Victory"
                  : "Defeat"}
              </Typography>
              <Button onClick={handleClose} color="info">
                <CloseIcon />
              </Button>
            </Stack>
            {gameState.winner === "draw" ? (
              <Typography
                id="modal-modal-description"
                sx={{ mt: 2 }}
                variant="h6"
              >
                The game has ended in a draw
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "monospace",
                }}
              >
                <Typography
                  id="modal-modal-description"
                  sx={{ mt: 2 }}
                  variant="h6"
                >
                  The game has ended.
                  <Zoom
                    in={true}
                    style={{
                      transitionDelay: "1000ms",
                    }}
                  >
                    <Box component="span" sx={{ fontWeight: "bold" }}>
                      {" "}
                      You{" "}
                      {gameState.winner.id === userId ? "won ✨" : "lost 💀"}
                    </Box>
                  </Zoom>
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    width: "80%",
                    py: 4,
                  }}
                >
                  <Typography fontSize={16} fontWeight={700}>
                    Round Results
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      px: 2,
                      flexWrap: "wrap",
                      alignSelf: "center",
                      justifyContent: "center",
                    }}
                  >
                    {gameState.history.map((round, index) => {
                      return (
                        <Zoom
                          in={true}
                          key={index}
                          style={{
                            transitionDelay: `${1000 + 400 * index}ms`,
                          }}
                        >
                          <Box key={index}>
                            <Typography variant="overline">
                              Round {index + 1}
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "center",
                                border: "2px solid",
                                borderColor:
                                  round.winner === "draw"
                                    ? "info.light"
                                    : round.winner && round.winner.id === userId
                                    ? "success.dark"
                                    : "error.dark",
                                borderRadius: "5px",
                                boxShadow: 2,
                                p: 1,
                                mx: 1,
                              }}
                            >
                              <Stack
                                direction="row"
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <img
                                  src={`images/${round.player1Choice}.svg`}
                                  alt={round.player1Choice}
                                  height={"40px"}
                                  width={"40px"}
                                />
                                vs
                                <img
                                  src={`images/${round.player2Choice}.svg`}
                                  alt={round.player2Choice}
                                  height={"40px"}
                                  width={"40px"}
                                />
                              </Stack>
                            </Box>
                          </Box>
                        </Zoom>
                      );
                    })}
                  </Box>
                  <Typography fontSize={16} fontWeight={700}>
                    MMR Change
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </Zoom>
      </Box>
    </Modal>
  );
};

export default GameFinishedAlert;
