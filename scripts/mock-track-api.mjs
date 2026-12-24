import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { z } from "zod";
import { SPONSORED_TRACKS, TRACKS } from "../app/config.ts";
import { firebaseProjectConfig } from "../lib/firebase-project.ts";

const trackIds = new Set([...TRACKS, ...SPONSORED_TRACKS].map(({ id }) => id));
const track = z.string().refine((id) => trackIds.has(id), "Unknown track ID");
const email = z.string().trim().email().toLowerCase();
const { apiKey, projectId } = firebaseProjectConfig;
const googleToken = z.object({
  aud: z.literal(projectId),
  iss: z.literal(`https://securetoken.google.com/${projectId}`),
  sub: z.string().min(1),
  email,
  email_verified: z.literal(true),
  firebase: z.object({ sign_in_provider: z.literal("google.com") }),
});
const teamId = z.string().trim().min(1);
const teams = z.array(z.object({
  teamId,
  leaderEmail: email,
  memberEmails: z.array(email),
  trackId: track.nullable().default(null),
}).strict()).parse(readJson(new URL("../mock/teams.json", import.meta.url)));
const selection = z.object({ teamId, trackId: track });
const stateFile = new URL("../mock/.track-locks.json", import.meta.url);
const tempFile = new URL("../mock/.track-locks.tmp", import.meta.url);
const locks = new Map(existsSync(stateFile) ? Object.entries(
  z.record(z.string(), track).parse(readJson(stateFile)),
) : []);
const members = new Map();
const teamIds = new Set();

for (const team of teams) {
  if (teamIds.has(team.teamId)) throw new Error(`Duplicate mock team ID: ${team.teamId}`);
  teamIds.add(team.teamId);
  addMember(team.leaderEmail, team, "leader");
  for (const address of team.memberEmails) addMember(address, team, "member");
}

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}

function addMember(address, team, role) {
  if (members.has(address)) throw new Error(`Duplicate mock team email: ${address}`);
  members.set(address, { team, role });
}

function send(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}

async function verifiedEmail(authorization) {
  const token = /^Bearer (\S+)$/i.exec(authorization ?? "")?.[1];
  if (!token) return null;
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken: token }),
    signal: AbortSignal.timeout(5_000),
  });
  if (response.status === 400 || response.status === 401) return null;
  if (!response.ok) throw new Error(`Firebase account lookup failed (${response.status})`);
  // Only trust claims after Firebase has accepted this exact token.
  const [user] = (await response.json()).users ?? [];
  if (user?.emailVerified !== true || typeof user.email !== "string") return null;
  const [, payload] = token.split(".");
  if (!payload) return null;
  let claims;
  try {
    claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }
  const decodedToken = googleToken.safeParse(claims).data;
  if (!decodedToken || decodedToken.sub !== user.localId || decodedToken.email !== user.email.trim().toLowerCase()) return null;
  return decodedToken.email;
}

async function parseSelection(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > 4096) {
      request.resume();
      return null;
    }
    chunks.push(chunk);
  }
  try {
    return selection.safeParse(JSON.parse(Buffer.concat(chunks).toString())).data ?? null;
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }
}

function currentTrack(team) {
  return team.trackId ?? locks.get(team.teamId) ?? null;
}

async function handle(request, response) {
  const path = new URL(request.url, "http://localhost").pathname;
  const lookup = request.method === "GET" && path === "/team";
  if (!lookup && !(request.method === "POST" && path === "/selection")) {
    return send(response, 404, { error: "Unknown endpoint" });
  }

  const address = await verifiedEmail(request.headers.authorization);
  if (!address) return send(response, 401, { error: "Verified Firebase email required" });
  const membership = members.get(address);
  if (lookup) {
    return send(response, 200, { team: membership ? {
      teamId: membership.team.teamId,
      role: membership.role,
      trackId: currentTrack(membership.team),
    } : null });
  }

  if (membership?.role !== "leader") return send(response, 403, { error: "Team leader required" });
  const input = await parseSelection(request);
  if (!input) return send(response, 400, { error: "Valid team ID and track ID required" });
  if (input.teamId !== membership.team.teamId) return send(response, 403, { error: "Team leader required" });
  if (currentTrack(membership.team) !== null) return send(response, 409, { error: "Track already locked" });

  const state = Object.fromEntries(locks);
  Object.defineProperty(state, input.teamId, { value: input.trackId, enumerable: true });
  writeFileSync(tempFile, `${JSON.stringify(state, null, 2)}\n`);
  renameSync(tempFile, stateFile);
  locks.set(input.teamId, input.trackId);
  return send(response, 200, { trackId: input.trackId });
}

createServer((request, response) => {
  handle(request, response).catch((error) => {
    console.error(error);
    send(response, 500, { error: "Mock track API failed" });
  });
}).listen(3419, "127.0.0.1", () => {
  console.log("Mock track API ready at http://127.0.0.1:3419");
});
