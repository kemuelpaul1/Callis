import { z } from "zod";

export const CreateCollectionSchema = z.object({
  backgroundColor: z.string().optional(),
  name: z.string().min(3).max(50),
  description: z.string().min(3).max(150).optional(),
  icon: z.string().optional(),
  iconColor: z.string().optional(),
});

export type CreateCollectionInput = z.infer<typeof CreateCollectionSchema>;
