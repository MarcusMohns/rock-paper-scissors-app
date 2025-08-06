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

export type LobbyType = {
  rooms: RoomType[];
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

export type RoomsType = {
  lobby: LobbyType;
  joinRoom: (roomName: string) => void;
  createRoom: (roomName: string) => void;
};
