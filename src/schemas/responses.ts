import { type ZodSchema, z } from "zod";
import { responseMetaSchema } from "./responseMeta";

export const leaderboard200ResponseSchema = (leaderboardUserSchema: ZodSchema) =>
  z.object({
    meta: responseMetaSchema,
    count: z.number().openapi({
      description: "The number of entries matching the filters, before limit and offset. 10,000 is the max.",
    }),
    data: leaderboardUserSchema.array(),
  });

export const communityEvent200ResponseSchema = (responseSchema: ZodSchema) =>
  z.object({
    meta: responseMetaSchema,
    count: z.number().openapi({ description: "The number of entries returned. 10,000 is the max." }),
    data: responseSchema,
  });

export const leaderboard404ResponseSchema = z.object({
  error: z.string(),
});

export const leaderboard500ResponseSchema = z.object({
  error: z.string(),
});
