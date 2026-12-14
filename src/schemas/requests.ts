import { z } from "zod";
import type { BaseAPIRoute } from "../types";
import { booleanQuerySchema } from "../utils/openApiParams";

export const leaderboardPlatformParamSchema = (apiRoute: BaseAPIRoute) =>
  z
    .enum(apiRoute.availablePlatforms as [string, ...string[]], {
      message: `This leaderboard requires one of the following platforms: ${apiRoute.availablePlatforms.join(", ")}. Example: /v1/leaderboard/${apiRoute.id}/${apiRoute.availablePlatforms[0]}`,
    })
    .openapi({
      param: {
        name: "platform",
        in: "path",
      },
      example: apiRoute.availablePlatforms[0],
    });

export const leaderboardCountQuerySchema = booleanQuerySchema("count", {
  description: "Return only the count of the leaderboard.",
  example: "true",
});

export const leaderboardNameQuerySchema = z
  .string()
  .optional()
  .openapi({
    param: {
      name: "name",
      in: "query",
    },
    example: "TTV",
    description: "Filter the leaderboard entries by name.",
  });

export const leaderboardClubTagQuerySchema = z
  .string()
  .optional()
  .openapi({
    param: {
      name: "clubTag",
      in: "query",
    },
    description: "The club tag to filter by. Will only work in leaderboards that support club tags.",
    example: "OG",
  });

export const leaderboardExactClubTagQuerySchema = booleanQuerySchema("exactClubTag", {
  description: "Whether to filter by exact club tag. Will only work in leaderboards that support club tags.",
  example: "true",
});

export const leaderboardLimitQuerySchema = z.coerce
  .number()
  .int()
  .min(1)
  .max(10_000)
  .optional()
  .openapi({
    param: {
      name: "limit",
      in: "query",
    },
    description: "Maximum number of entries to return, applied after filters.",
    example: 10,
  });

export const leaderboardOffsetQuerySchema = z.coerce
  .number()
  .int()
  .min(0)
  .optional()
  .openapi({
    param: {
      name: "offset",
      in: "query",
    },
    description: "Number of entries to skip, applied after filters. Defaults to 0.",
    example: 0,
  });
