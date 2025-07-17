export type RoomType = {
  name: string;
  users: string[];
};

export type LobbyType = {
  rooms: RoomType[];
};

export type UserType = {
  id: string;
  name: string;
};
export type ChatMessageType = {
  userId: string;
  name: string;
  message: string;
};
