import { z } from "zod";

const stepSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  explanation: z.string().min(1),
  startTime: z.number().nonnegative(),
  endTime: z.number().positive(),
}).refine((step) => step.endTime > step.startTime, {
  message: "Step endTime must be greater than startTime",
});

const eventSchema = z.object({
  id: z.string().min(1),
  at: z.number().nonnegative(),
  type: z.string().min(1),
  target: z.string().optional(),
  payload: z.record(z.string(), z.unknown()).optional(),
});

export const simulationSceneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  duration: z.number().positive(),
  viewport: z.object({
    width: z.number().positive(),
    height: z.number().positive(),
  }),
  initialState: z.record(z.string(), z.unknown()),
  steps: z.array(stepSchema).min(1),
  events: z.array(eventSchema),
}).superRefine((scene, ctx) => {
  for (const step of scene.steps) {
    if (step.endTime > scene.duration) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Step "${step.id}" ends after the scene duration`,
      });
    }
  }

  for (const event of scene.events) {
    if (event.at > scene.duration) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Event "${event.id}" occurs after the scene duration`,
      });
    }
  }

  const sorted = [...scene.steps].sort((a, b) => a.startTime - b.startTime);
  for (let index = 1; index < sorted.length; index += 1) {
    if (sorted[index].startTime < sorted[index - 1].endTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Steps "${sorted[index - 1].id}" and "${sorted[index].id}" overlap`,
      });
    }
  }
});

export function validateSimulationScene(input: unknown) {
  return simulationSceneSchema.parse(input);
}
