export function Events({ events }: { events: string[] }) {
  return (
    <ul>
      Chat
      {events.map((event, index) => (
        <li key={index}>{event}</li>
      ))}
    </ul>
  );
}
