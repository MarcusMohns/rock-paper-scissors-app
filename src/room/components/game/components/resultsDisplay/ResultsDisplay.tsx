import Box from "@mui/material/Box";
import type {
  PlayersType,
  RoundType,
  MoveType,
  RoundHistoryType,
} from "../../../../../types";
import PlayerResult from "./components/playerResult/PlayerResult";
import MoveDisplay from "./components/moveDisplay/MoveDisplay";

type ResultsDisplayProps = {
  players: PlayersType;
  rounds: RoundType[];
  previousRound: RoundHistoryType | null;
};

const ResultsDisplay = ({
  players,
  rounds,
  previousRound,
}: ResultsDisplayProps) => {
  if (!players.player1 || !players.player2) return;
  const results = () => {
    // Put in round number and pass through.
    let player1Score = 0;
    let player2Score = 0;

    const player1Moves: MoveType[] = [];
    const player2Moves: MoveType[] = [];

    rounds.forEach((round) => {
      if (!round.winner || !players || !players.player1 || !players.player2) {
        return;
      }
      player1Moves.push({
        move: round.player1Choice,
        won: round.winner.id === players.player1.id,
      });
      player2Moves.push({
        move: round.player2Choice,
        won: round.winner.id === players.player2.id,
      });
      if (round.winner.id === players.player1.id) {
        player1Score += 1;
      } else if (round.winner.id === players.player2.id) {
        player2Score += 1;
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
        backgroundColor: "primary.main",
        boxShadow: 5,
        m: 2,
        borderRadius: 2,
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
          playerNum={1}
          playerName={players.player1.name}
          playerMoves={player1.moves}
          playerScore={player1.score}
          roundQty={rounds.length}
        />
        {previousRound && (
          <MoveDisplay round={previousRound} players={players} />
        )}

        <PlayerResult
          playerNum={2}
          playerName={players.player2.name}
          playerMoves={player2.moves}
          playerScore={player2.score}
          roundQty={rounds.length}
        />
      </Box>
    </Box>
  );
};

export default ResultsDisplay;
