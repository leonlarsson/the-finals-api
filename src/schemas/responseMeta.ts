import { z } from "zod";

export const responseMetaSchema = z
  .object({
    leaderboardVersion: z.string().openapi({ description: "The leaderboard version selected.", example: "s4" }),
    leaderboardPlatform: z
      .string()
      .optional()
      .openapi({ description: "The leaderboard platform selected.", example: "crossplay" }),
    dataSource: z.enum(["fetch", "kv", "backup"]).openapi({
      description:
        "The data source used.<br/><b>Fetch</b>: data was fetched from Embark.<br/><b>KV</b>: Data was fetched from KV (static storage).<br/><b>Backup</b>: Data was fetched from a backup KV, because the fetch to Embark failed.",
      example: "fetch",
    }),
    nameFilter: z.string().optional().openapi({ description: "The chosen name filter.", example: "ttv" }),
    clubTagFilter: z.string().optional().openapi({ description: "The chosen club tag filter.", example: "OG" }),
    exactClubTag: z.boolean().optional().openapi({
      description: "Whether the club tag filter is set to exact match.",
      example: false,
    }),
    returnCountOnly: z
      .boolean()
      .openapi({ description: "Whether the response only contains the count of the leaderboard.", example: false }),
    limit: z
      .number()
      .optional()
      .openapi({ description: "The maximum number of entries returned, if set.", example: 10 }),
    offset: z.number().optional().openapi({ description: "The number of entries skipped.", example: 0 }),
  })
  .openapi({
    title: "Response Meta",
    description: "Metadata about the leaderboard response.",
  });
