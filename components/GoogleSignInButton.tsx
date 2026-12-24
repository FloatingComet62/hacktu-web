"use client";

import { signInWithPopup } from "firebase/auth";
import Link from "next/link";
import { useState } from "react";
import { auth, googleProvider } from "@/lib/firebase";
import { useAuthUser } from "@/lib/useAuthUser";

export default function GoogleSignInButton() {
  const user = useAuthUser();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (user) {
    return <Link className="arcade-button arcade-button--small" href="/submit">View selection</Link>;
  }

  async function signIn() {
    setBusy(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="google-sign-in">
      <button
        className="arcade-button arcade-button--small"
        type="button"
        onClick={signIn}
        disabled={busy || user === undefined}
      >
        {busy ? "Signing in…" : "Sign in with Google"}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
