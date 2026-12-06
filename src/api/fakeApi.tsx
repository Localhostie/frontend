export type Event = { id: number; title: string };

const events: Event[] = [
  { id: 1, title: "Dugnad i parken" },
  { id: 2, title: "Årsmøte" },
];

// ponytail: fake data, replace with a real fetch when the backend is ready
export function fetchEvents(mode: string | null): Promise<Event[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (mode === "error") reject(new Error("Could not load events"));
      else if (mode === "empty") resolve([]);
      else resolve(events);
    }, 1000);
  });
}
