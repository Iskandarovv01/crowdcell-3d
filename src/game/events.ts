import { LevelEvent } from "./types";

export function getDueEvents(events: LevelEvent[], elapsed: number, triggered: string[]) {
  return events.filter((event) => event.time <= elapsed && !triggered.includes(event.id));
}
