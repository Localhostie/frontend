import { getApiEventsUpcoming, type EventSummaryDto } from "./generated";

export type EventSummary = EventSummaryDto;

export async function fetchUpcomingEvents(): Promise<EventSummary[]> {
  const { data, error, response } = await getApiEventsUpcoming();
  if (error || !data) {
    throw new Error(`Could not load events (${response?.status})`);
  }
  return data;
}
