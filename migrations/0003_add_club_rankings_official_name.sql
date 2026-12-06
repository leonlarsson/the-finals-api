-- Migration number: 0003 	 2026-12-06T22:18:27.704Z

ALTER TABLE club_rankings ADD COLUMN official_club_name TEXT;

-- One-off backfill since frozen leaderboards are never re-indexed. Grouped once to avoid a per-club scan.
-- Aliased official_name, not name, since leaderboard_entries.name would win in HAVING.
UPDATE club_rankings
SET official_club_name = t.official_name
FROM (
  SELECT leaderboard_id, club_tag, MAX(NULLIF(official_club_name, '')) AS official_name
  FROM leaderboard_entries
  WHERE club_tag IS NOT NULL AND club_tag != ''
  GROUP BY leaderboard_id, club_tag
  HAVING official_name IS NOT NULL
) AS t
WHERE club_rankings.leaderboard_id = t.leaderboard_id AND club_rankings.club_tag = t.club_tag;
