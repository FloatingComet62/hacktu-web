import type { User } from "firebase/auth";
import { z } from "zod";

const base = "/api/track-selection";
const trackId = z.string().min(1);
const teamSchema = z.object({
  teamId: z.string().min(1),
  role: z.enum(["leader", "member"]),
  trackId: trackId.nullable(),
});
const lookupSchema = z.object({ team: teamSchema.nullable() });
const selectionSchema = z.object({ trackId });

export type SelectionTeam = z.infer<typeof teamSchema>;

export async function loadSelectionTeam(user: User, signal: AbortSignal) {
  const response = await fetch(`${base}/team`, {
    headers: { Authorization: `Bearer ${await user.getIdToken()}` },
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error(`Team lookup failed (${response.status})`);
  return lookupSchema.parse(await response.json()).team;
}

export async function lockTrack(user: User, teamId: string, trackId: string) {
  const response = await fetch(`${base}/selection`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await user.getIdToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ teamId, trackId }),
  });
  if (response.status === 409) return null;
  if (!response.ok) throw new Error(`Track selection failed (${response.status})`);
  return selectionSchema.parse(await response.json()).trackId;
}
