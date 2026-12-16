import { z } from 'zod';

const Item = z.object({
  kind: z.enum(['card', 'choice', 'short']),
  topic: z.string().min(1).max(80),
  prompt: z.string().min(1),
  answer: z.string().min(1),
  options: z.array(z.string()).optional(),   // choice only: exactly 4, one equal to answer
  accept: z.array(z.string()).optional(),    // short only: other answers that count
  explanation: z.string().default(''),
}).superRefine((it, ctx) => {
  if (it.kind === 'choice') {
    if (!it.options || it.options.length !== 4) ctx.addIssue({ code: 'custom', message: 'choice needs exactly 4 options' });
    else if (!it.options.includes(it.answer)) ctx.addIssue({ code: 'custom', message: 'choice answer must be one of the options' });
  }
});

export const Lesson = z.object({
  title: z.string().min(1),
  subject: z.string().default(''),
  summary: z.string().default(''),
  notes: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
  items: z.array(Item).min(1),
});
export const LessonShape = JSON.stringify(z.toJSONSchema(Lesson));
