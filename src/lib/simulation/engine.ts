
import type {
  SimulationScene,
  SimulationSnapshot,
} from "./types";

/**
 * Reconstruct a deterministic snapshot from the initial state
 * and all events whose timestamps are at or before the requested time.
 */
export function getSimulationSnapshot<
  TState extends Record<string, unknown>,
>(
  scene: SimulationScene<TState>,
  requestedTime: number,
): SimulationSnapshot<TState> {
  const time = Math.max(0, Math.min(scene.duration, requestedTime));

  // Use a mutable record internally because generic TState is read-only
  // for indexed writes under strict TypeScript checking.
  const state: Record<string, unknown> = structuredClone(
    scene.initialState,
  );

  const events = [...scene.events]
    .filter((event) => event.at <= time)
    .sort((a, b) => a.at - b.at);

  for (const event of events) {
    if (!event.target) continue;

    const payload = event.payload ?? {};

    if (Object.prototype.hasOwnProperty.call(payload, "value")) {
      state[event.target] = payload.value;
    } else {
      const currentValue = state[event.target];

      state[event.target] = {
        ...(typeof currentValue === "object" && currentValue !== null
          ? currentValue
          : {}),
        ...payload,
        lastEvent: event.type,
      };
    }
  }

  const activeStep =
    scene.steps.find(
      (step) => time >= step.startTime && time < step.endTime,
    ) ??
    (time >= scene.duration
      ? scene.steps[scene.steps.length - 1]
      : null);

  return {
    time,
    progress: time / scene.duration,
    activeStep,
    state: state as TState,
  };
}

export function formatSimulationTime(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}
