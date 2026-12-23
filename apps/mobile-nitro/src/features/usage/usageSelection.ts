import { minuteTick } from "@t3tools/client-runtime/clock";
import type { EnvironmentId } from "@t3tools/contracts";
import { useSyncExternalStore } from "react";

/** Epoch ms floored to the minute, advancing each wall-clock minute. */
export function useNowMinuteMs(): number {
  const minute = useSyncExternalStore(minuteTick.subscribe, minuteTick.getSnapshot);
  return Date.parse(`${minute}:00Z`);
}

export function selectPresentations<Value>(
  presentations: ReadonlyMap<EnvironmentId, Value>,
  selectedEnvironmentIds: ReadonlySet<EnvironmentId> | null,
): ReadonlyMap<EnvironmentId, Value> {
  return selectedEnvironmentIds === null
    ? presentations
    : new Map([...presentations].filter(([id]) => selectedEnvironmentIds.has(id)));
}
