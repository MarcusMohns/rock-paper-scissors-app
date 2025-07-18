export type UserType = {
  id: string;
  name: string;
};

export type RoomType = {
  name: string;
  users: string[];
};

export type LobbyType = {
  rooms: RoomType[];
};

export type ChatMessageType = {
  userId: string;
  name: string;
  message: string;
};
