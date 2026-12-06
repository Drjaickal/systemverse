"use client";

import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  SimulationMode,
  SimulationScene,
} from "@/lib/simulation/types";
import {
  formatSimulationTime,
  getSimulationSnapshot,
} from "@/lib/simulation/engine";

interface SimulationPlayerProps<TState extends Record<string, unknown>> {
  scene: SimulationScene<TState>;
  renderScene: (args: {
    time: number;
    state: TState;
    mode: SimulationMode;
  }) => ReactNode;
}

const SPEEDS = [0.5, 1, 1.5, 2];

export default function SimulationPlayer<TState extends Record<string, unknown>>({
  scene,
  renderScene,
}: SimulationPlayerProps<TState>) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [mode, setMode] = useState<SimulationMode>("guided");
  const frameRef = useRef<number | null>(null);
  const previousFrameRef = useRef<number | null>(null);

  const snapshot = useMemo(
    () => getSimulationSnapshot(scene, time),
    [scene, time],
  );

  const stop = useCallback(() => {
    setPlaying(false);
    previousFrameRef.current = null;
  }, []);

  useEffect(() => {
    if (!playing) return;

    const tick = (timestamp: number) => {
      if (previousFrameRef.current === null) {
        previousFrameRef.current = timestamp;
      }

      const deltaSeconds =
        (timestamp - previousFrameRef.current) / 1000;
      previousFrameRef.current = timestamp;

      setTime((current) => {
        const next = Math.min(
          scene.duration,
          current + deltaSeconds * speed,
        );

        if (next >= scene.duration) {
          setPlaying(false);
          previousFrameRef.current = null;
        }

        return next;
      });

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = null;
      previousFrameRef.current = null;
    };
  }, [playing, scene.duration, speed]);


  const seekToStep = (index: number) => {
    const step = scene.steps[index];
    if (!step) return;
    setTime(step.startTime);
    setPlaying(false);
  };

  const currentStepIndex = snapshot.activeStep
    ? scene.steps.findIndex((step) => step.id === snapshot.activeStep?.id)
    : 0;

  const handleSeek = (value: number) => {
    setTime(value);
    if (value >= scene.duration) stop();
  };

  return (
    <section className="sv-sim-player" aria-label={`${scene.title} simulation`}>
      <div className="sv-sim-heading">
        <div>
          <p className="sv-sim-kicker">SYSTEMVERSE SIMULATION</p>
          <h2>{scene.title}</h2>
          <p className="sv-sim-description">{scene.description}</p>
        </div>

        <div className="sv-sim-mode" role="group" aria-label="Playback mode">
          <button
            type="button"
            aria-pressed={mode === "guided"}
            className={mode === "guided" ? "is-active" : ""}
            onClick={() => setMode("guided")}
          >
            Guided
          </button>
          <button
            type="button"
            aria-pressed={mode === "interactive"}
            className={mode === "interactive" ? "is-active" : ""}
            onClick={() => setMode("interactive")}
          >
            Interactive
          </button>
        </div>
      </div>

      <div
        className="sv-sim-stage"
        style={{
          aspectRatio: `${scene.viewport.width} / ${scene.viewport.height}`,
        }}
      >
        {renderScene({ time, state: snapshot.state, mode })}
      </div>

      <div className="sv-sim-step">
        <span className="sv-sim-step-count">
          STEP {Math.max(0, currentStepIndex + 1)} / {scene.steps.length}
        </span>
        <h3>{snapshot.activeStep?.title ?? "Ready to explore"}</h3>
        <p>
          {snapshot.activeStep?.explanation ??
            "Start the simulation to follow the system step by step."}
        </p>
      </div>

      <div className="sv-sim-timeline">
        <input
          aria-label="Simulation timeline"
          type="range"
          min={0}
          max={scene.duration}
          step={0.05}
          value={time}
          onChange={(event) => handleSeek(Number(event.target.value))}
          style={{ "--sv-progress": `${snapshot.progress * 100}%` } as React.CSSProperties}
        />
        <div className="sv-sim-time">
          <span>{formatSimulationTime(time)}</span>
          <span>{formatSimulationTime(scene.duration)}</span>
        </div>
      </div>

      <div className="sv-sim-controls">
        <div className="sv-sim-main-controls">
          <button
            type="button"
            aria-label="Restart simulation"
            onClick={() => {
              setTime(0);
              setPlaying(false);
            }}
          >
            <RotateCcw size={17} />
          </button>
          <button
            type="button"
            aria-label="Previous step"
            onClick={() => seekToStep(Math.max(0, currentStepIndex - 1))}
          >
            <SkipBack size={17} />
          </button>
          <button
            type="button"
            className="sv-sim-play"
            aria-label={playing ? "Pause simulation" : "Play simulation"}
            onClick={() => {
              if (time >= scene.duration) setTime(0);
              setPlaying((value) => !value);
            }}
          >
            {playing ? <Pause size={19} /> : <Play size={19} />}
          </button>
          <button
            type="button"
            aria-label="Next step"
            onClick={() =>
              seekToStep(
                Math.min(scene.steps.length - 1, currentStepIndex + 1),
              )
            }
          >
            <SkipForward size={17} />
          </button>
        </div>

        <label className="sv-sim-speed">
          <span>Speed</span>
          <select
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
            aria-label="Playback speed"
          >
            {SPEEDS.map((value) => (
              <option key={value} value={value}>
                {value}x
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="sv-sim-chapters" aria-label="Simulation chapters">
        {scene.steps.map((step, index) => (
          <button
            type="button"
            key={step.id}
            className={index === currentStepIndex ? "is-active" : ""}
            onClick={() => seekToStep(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {step.title}
          </button>
        ))}
      </div>
    </section>
  );
}
