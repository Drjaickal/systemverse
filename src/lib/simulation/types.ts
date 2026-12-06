export type SimulationMode = "guided" | "interactive";

export interface SimulationStep {
  id: string;
  title: string;
  explanation: string;
  startTime: number;
  endTime: number;
}

export interface SimulationEvent {
  id: string;
  at: number;
  type: string;
  target?: string;
  payload?: Record<string, unknown>;
}

export interface SimulationScene<TState extends Record<string, unknown> = Record<string, unknown>> {
  id: string;
  title: string;
  description: string;
  duration: number;
  viewport: {
    width: number;
    height: number;
  };
  initialState: TState;
  steps: SimulationStep[];
  events: SimulationEvent[];
}

export interface SimulationSnapshot<TState extends Record<string, unknown> = Record<string, unknown>> {
  time: number;
  progress: number;
  activeStep: SimulationStep | null;
  state: TState;
}
