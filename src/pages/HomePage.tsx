import { useEffect, useState } from "react";
import { Link } from "react-router";
import AsyncState from "../components/AsyncState";
import { fetchUpcomingEvents, type EventSummary } from "../api/events";

type Result = { events: EventSummary[]; error: string | null };

export default function HomePage() {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchUpcomingEvents()
      .then((events) => {
        if (!ignore) setResult({ events, error: null });
      })
      .catch((e: Error) => {
        if (!ignore) setResult({ events: [], error: e.message });
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <h1>Events</h1>
      <AsyncState
        loading={result === null}
        error={result?.error}
        isEmpty={result?.events.length === 0}
        emptyText="No events yet."
      >
        <ul>
          {result?.events.map((e) => (
            <li key={e.id}>
              <Link to={`/events/${e.id}`}>{e.name}</Link>
            </li>
          ))}
        </ul>
      </AsyncState>
    </>
  );
}
