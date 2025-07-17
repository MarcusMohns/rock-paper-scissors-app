export function Events({ chat }: { chat: string[] }) {
  return (
    <ul>
      Chat
      {chat.map((event, index) => (
        <li key={index}>{event}</li>
      ))}
    </ul>
  );
}
