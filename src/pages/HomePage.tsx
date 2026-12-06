import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import AsyncState from "../components/AsyncState";
import { fetchEvents, type Event } from "../api/fakeApi";

type Result = { mode: string | null; events: Event[]; error: string | null };

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("state");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let ignore = false;
    fetchEvents(mode)
      .then((events) => {
        if (!ignore) setResult({ mode, events, error: null });
      })
      .catch((e: Error) => {
        if (!ignore) setResult({ mode, events: [], error: e.message });
      });
    return () => {
      ignore = true;
    };
  }, [mode]);

  const loading = result?.mode !== mode; // result is missing, or belongs to an older URL
  const events = result?.events ?? [];

  return (
    <>
      <h1>Events</h1>
      <AsyncState
        loading={loading}
        error={result?.error}
        isEmpty={events.length === 0}
        emptyText="No events yet."
      >
        <ul>
          {events.map((e) => (
            <li key={e.id}>
              <Link to={`/events/${e.id}`}>{e.title}</Link>
            </li>
          ))}
        </ul>
      </AsyncState>
    </>
  );
}
