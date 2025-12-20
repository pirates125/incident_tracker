import { z } from "zod";

export const newIncidentSchema = z.object({
  title: z.string().min(3, "Title must be as least 3 characters"),
  description: z.string().min(10, "Description must be as least 10 characters"),
  severity: z.enum(["Low", "Medium", "High", "Critical"]),
});

export type NewIncidentSchema = z.infer<typeof newIncidentSchema>;
