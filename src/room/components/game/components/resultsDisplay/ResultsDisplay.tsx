import Box from "@mui/material/Box";
import type { PlayersType, RoundType } from "../../../../../types";
import PlayerResult from "./component/playerResult";

type ResultsDisplayProps = {
  players: PlayersType;
  rounds: RoundType[];
};

const ResultsDisplay = ({ players, rounds }: ResultsDisplayProps) => {
  if (!players.player1 || !players.player2) return;
  const results = () => {
    const defaultMoves = Array.from({ length: rounds.length }, () => "none");
    // Put in round number and pass through.
    let player1Score = 0;
    let player2Score = 0;

    let player1Moves = [...defaultMoves];
    let player2Moves = [...defaultMoves];

    rounds.forEach((round) => {
      if (!round.winner || !players || !players.player1 || !players.player2) {
        return;
      }
      if (round.winner.id === players.player1.id) {
        player1Score += 1;
        player1Moves = [...player1Moves, round.player1Choice];
      } else if (round.winner.id === players.player2.id) {
        player2Score += 1;
        player2Moves = [...player2Moves, round.player2Choice];
      }
    });
    return {
      player1: { score: player1Score, moves: player1Moves },
      player2: { score: player2Score, moves: player2Moves },
    };
  };

  const { player1, player2 } = results();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <PlayerResult
          playerName={players.player1.name}
          playerMoves={player1.moves}
          playerScore={player1.score}
        />
        <PlayerResult
          playerName={players.player2.name}
          playerMoves={player2.moves}
          playerScore={player2.score}
        />
      </Box>
    </Box>
  );
};

export default ResultsDisplay;
