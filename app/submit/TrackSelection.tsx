"use client";

import { getRedirectResult, signInWithPopup, signInWithRedirect, signOut, type User } from "firebase/auth";
import { ChevronDown, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SOCIALS, SPONSORED_TRACKS, TRACKS, type SponsorTrack, type Track } from "@/app/config";
import TrackConfirmation from "@/components/TrackConfirmation";
import { auth, googleProvider, usesSameOriginAuth } from "@/lib/firebase";
import { loadSelectionTeam, lockTrack, type SelectionTeam } from "@/lib/track-selection";
import { useAuthUser } from "@/lib/useAuthUser";

const redirectKey = "hacktu-track-auth-redirect";
const tracks: (Track | SponsorTrack)[] = [...TRACKS, ...SPONSORED_TRACKS];
const trackGroups = [
  { label: "HackTU tracks", options: TRACKS },
  { label: "Sponsor tracks", options: SPONSORED_TRACKS },
];

function startGoogleRedirect() {
  sessionStorage.setItem(redirectKey, "1");
  return signInWithRedirect(auth, googleProvider);
}

export default function TrackSelection() {
  const user = useAuthUser();
  const router = useRouter();
  const [redirectFailed, setRedirectFailed] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [signInFailed, setSignInFailed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(false);

  useEffect(() => {
    if (user === undefined || loggingOut || !usesSameOriginAuth()) return;

    let active = true;
    async function resumeSignIn() {
      try {
        if (user) {
          sessionStorage.removeItem(redirectKey);
          return;
        }
        const result = await getRedirectResult(auth);
        if (!active || result) return;
        if (!sessionStorage.getItem(redirectKey)) {
          await startGoogleRedirect();
          return;
        }
      } catch {
        // A failed redirect can be retried with a popup instead.
      }
      if (active && !user) setRedirectFailed(true);
    }
    void resumeSignIn();
    return () => { active = false; };
  }, [user, loggingOut]);

  async function logout() {
    setLoggingOut(true);
    setLogoutError(false);
    try {
      await signOut(auth);
      router.replace("/");
    } catch {
      setLogoutError(true);
      setLoggingOut(false);
    }
  }

  async function signIn() {
    setSigningIn(true);
    setSignInFailed(false);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setSignInFailed(true);
    } finally {
      setSigningIn(false);
    }
  }

  return (
    <>
      <header className="track-selection-header">
        <h1 className="section-title" id="selection-title">Select a track</h1>
        {user && (
          <button
            className="arcade-button arcade-button--secondary track-logout"
            type="button"
            aria-label="Sign out"
            title="Sign out"
            disabled={loggingOut}
            onClick={logout}
          >
            <LogOut size={18} aria-hidden="true" />
          </button>
        )}
      </header>
      {logoutError && <p role="alert">Couldn’t sign out. Please try again.</p>}
      {loggingOut ? <p role="status">Signing out…</p> : user ? (
        <TeamSelection key={user.uid} user={user} />
      ) : user === null && (redirectFailed || !usesSameOriginAuth()) ? (
        <div className="track-panel">
          <p>Sign in with the Google account you used on Devfolio.</p>
          {signInFailed && <p role="alert">Google sign-in didn’t finish. Try again and allow pop-ups if prompted.</p>}
          <button className="arcade-button" type="button" onClick={signIn} disabled={signingIn}>
            {signingIn ? "Signing in…" : "Sign in with Google"}
          </button>
        </div>
      ) : <p role="status">{user === undefined ? "Checking sign-in…" : "Redirecting to Google…"}</p>}
    </>
  );
}

type TeamLookup = { status: "loading" } | { status: "error" } | { status: "ready"; team: SelectionTeam | null };

function TeamSelection({ user }: { user: User }) {
  const [lookup, setLookup] = useState<TeamLookup>({ status: "loading" });
  const [revision, setRevision] = useState(0);

  function refreshTeam() {
    setLookup({ status: "loading" });
    setRevision((value) => value + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    loadSelectionTeam(user, controller.signal).then(
      (team) => { if (!controller.signal.aborted) setLookup({ status: "ready", team }); },
      () => { if (!controller.signal.aborted) setLookup({ status: "error" }); },
    );
    return () => controller.abort();
  }, [user, revision]);

  if (lookup.status === "loading") return <p role="status">Looking up your Devfolio team…</p>;
  if (lookup.status === "error") {
    return (
      <div className="track-panel">
        <p role="alert">Couldn’t load your team. Please try again.</p>
        <button className="arcade-button" type="button" onClick={refreshTeam}>Try again</button>
      </div>
    );
  }
  const { team } = lookup;
  if (!team) {
    return <p className="track-panel">No Devfolio team was found for <strong>{user.email}</strong>. Use the Google account associated with your Devfolio registration.</p>;
  }
  if (team.trackId) return <LockedTrack trackId={team.trackId} />;
  if (team.role === "member") return <p className="track-panel">Ask your team leader to select a track.</p>;

  return <TrackPicker user={user} teamId={team.teamId} onConflict={refreshTeam} />;
}

function TrackDetails({ track }: { track: Track | SponsorTrack }) {
  return (
    <>
      <h2>{track.name}</h2>
      {"sponsor" in track && <p><strong>Sponsored by {track.sponsor}</strong></p>}
      <p>{track.description}</p>
      {"attachments" in track && track.attachments.map(({ link, label }) => (
        <a className="track-inline-link" key={link} href={link} target="_blank" rel="noreferrer">{label}</a>
      ))}
    </>
  );
}

function LockedTrack({ trackId }: { trackId: string }) {
  const track = tracks.find(({ id }) => id === trackId);
  return (
    <section className="track-panel track-panel--locked">
      <p role="status"><strong>Your team’s track is locked in.</strong></p>
      {track ? <TrackDetails track={track} /> : <p>Track details are unavailable.</p>}
    </section>
  );
}

function TrackDropdown({ track, onSelect, disabled }: {
  track: Track | undefined;
  onSelect: (id: string) => void;
  disabled: boolean;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="track-dropdown" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        event.preventDefault();
        close();
      }
    }}>
      <p id="team-track-label">Choose your team’s track</p>
      <button
        className="track-dropdown-trigger"
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-controls="team-track-options"
        aria-labelledby="team-track-label team-track-value"
        onClick={() => setOpen(!open)}
      >
        <span id="team-track-value">{track?.name ?? "Choose a track"}</span>
        <ChevronDown size={20} aria-hidden="true" />
      </button>
      <div className="track-dropdown-options" id="team-track-options" hidden={!open}>
        {trackGroups.map(({ label, options }) => (
          <section aria-label={label} key={label}>
            <p className="track-dropdown-group" aria-hidden="true">{label}</p>
            {options.map(({ id, name }) => (
              <button
                className="track-dropdown-option"
                key={id}
                type="button"
                aria-current={track?.id === id ? true : undefined}
                disabled={disabled}
                onClick={() => { onSelect(id); close(); }}
              >
                {name}
              </button>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

function TrackPicker({ user, teamId, onConflict }: {
  user: User;
  teamId: string;
  onConflict: () => void;
}) {
  const [trackId, setTrackId] = useState("");
  const [joinedDiscord, setJoinedDiscord] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [lockedTrackId, setLockedTrackId] = useState<string>();
  const track = tracks.find(({ id }) => id === trackId);

  async function confirmSelection() {
    if (!track || !joinedDiscord || busy) return;
    setBusy(true);
    setError(false);
    try {
      const locked = await lockTrack(user, teamId, track.id);
      if (locked === null) onConflict();
      else setLockedTrackId(locked);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  if (lockedTrackId) return <LockedTrack trackId={lockedTrackId} />;
  return (
    <section className="track-panel track-picker" aria-label="Team track selection">
      <TrackDropdown track={track} onSelect={setTrackId} disabled={busy} />
      <div className="track-preview" aria-live="polite" aria-atomic="true">
        {track && <TrackDetails track={track} />}
      </div>
      <div>
        <label className="track-discord">
          <input type="checkbox" checked={joinedDiscord} onChange={(event) => setJoinedDiscord(event.target.checked)} disabled={busy} />
          Have you joined Creative Computing Society Discord (all the hackathon updates will be shared there)?
        </label>
        <a className="track-inline-link" href={SOCIALS.discord} target="_blank" rel="noreferrer">Join the CCS Discord</a>
      </div>
      <div>
        <TrackConfirmation
          trackName={track?.name ?? ""}
          trigger={<button className="arcade-button" type="button" disabled={!track || !joinedDiscord || busy}>{busy ? "Locking in…" : "Select"}</button>}
          onConfirm={confirmSelection}
        />
      </div>
      {busy && <p role="status">Saving your team’s track…</p>}
      {error && <p role="alert">Couldn’t confirm your selection. Please try again.</p>}
    </section>
  );
}
