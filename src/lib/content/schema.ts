
import { z } from "zod";

const slugSchema = z
    .string()
    .min(1)
    .max(100)
    .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must contain lowercase letters, numbers and hyphens only.",
    );

export const domainSchema = z.object({
    slug: slugSchema,
    title: z.string().min(2).max(80),
    description: z.string().min(20).max(300),
    icon: z.string().min(1),
    accent: z.string().min(1),
    order: z.number().int().nonnegative(),
    featured: z.boolean().default(false),
});

export const lessonSchema = z.object({
    slug: slugSchema,
    domain: slugSchema,
    title: z.string().min(5).max(120),
    description: z.string().min(20).max(300),
    difficulty: z.enum(["beginner", "intermediate", "advanced"]),
    estimatedMinutes: z.number().int().positive(),
    tags: z.array(z.string().min(1)).min(1),
    status: z.enum(["draft", "published"]).default("draft"),
    featured: z.boolean().default(false),
    order: z.number().int().nonnegative(),
});

export type Domain = z.infer<typeof domainSchema>;
export type Lesson = z.infer<typeof lessonSchema>;

export function validateDomain(input: unknown): Domain {
    return domainSchema.parse(input);
}

export function validateLesson(input: unknown): Lesson {
    return lessonSchema.parse(input);
}
