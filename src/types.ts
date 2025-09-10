export type UserType = {
  id: string;
  name: string;
  socketId: string;
  color: string;
  themePreference: string;
};

export type RoomType = {
  name: string;
  users: UserType[];
};

export type ChatMessageType = {
  userId: string;
  name: string;
  message: string;
};

export type MessageType = {
  message: string;
  user: UserType;
  date: string;
};

export type RoomResponseType = {
  roomName: string;
  status: string;
};

export type ResponseType = {
  status: string;
};

export type RoomsType = {
  handleSetInRoom: (roomName: string) => void;
  rooms: RoomType[];
};

export type ErrorType = {
  status: boolean;
  message: string;
};

export type PlayersType = {
  player1: UserType | null;
  player2: UserType | null;
};

export type PlayersResponseType = {
  players: PlayersType;
  status: string;
};

export type GameStateResponseType = {
  status: string;
  game: {
    name: string;
    players: {
      player1: UserType | null;
      player2: UserType | null;
    };
    state: {
      winner: UserType | "draw" | null;
      status: StatusType;
      rounds: RoundType[];
      combatLog: [];
    };
  };
};
export type StatusType = "waiting" | "playing" | "finished";

export type GameType = {
  name: string;
  players: {
    player1: UserType | null;
    player2: UserType | null;
  };
  state: GameStateType;
};

export type SetSocketDataResponse = {
  status: string;
  game: GameType | null;
};

export type GameStateType = {
  winner: UserType | "draw" | null;
  status: StatusType;
  rounds: RoundType[];
  combatLog: [];
};

export type RoundType = {
  player1Choice: "rock" | "paper" | "scissors" | null;
  player2Choice: "rock" | "paper" | "scissors" | null;
  winner: UserType | "draw" | null;
};

export type RockPaperScissor = "rock" | "paper" | "scissors" | null;
