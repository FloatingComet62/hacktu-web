"use client";

import { signInWithPopup } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  HACKATHON_DATE,
  HACKATHON_END_DATE,
  REGISTERATION_DEADLINE,
} from "@/app/config";
import { useCountdown } from "@/app/utils";
import { auth, googleProvider } from "@/lib/firebase";
import { useAuthUser } from "@/lib/useAuthUser";
import ApplyWithDevfolio from "./ApplyWithDevfolio";
import Countdown from "./Countdown";

const registrationDeadline = Date.parse(REGISTERATION_DEADLINE);
const eventEndTime = Date.parse(`${HACKATHON_END_DATE}T23:59:59.999+05:30`);

export default function HeroRegistration() {
  const { now, isPassed: eventStarted, ...countdown } = useCountdown(HACKATHON_DATE);
  const registrationClosed = now >= registrationDeadline;
  const eventEnded = now > eventEndTime;
  const user = useAuthUser();
  const router = useRouter();
  const [signingIn, setSigningIn] = useState(false);
  const [signInFailed, setSignInFailed] = useState(false);

  async function signInAndContinue() {
    setSigningIn(true);
    setSignInFailed(false);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/submit");
    } catch {
      setSignInFailed(true);
    } finally {
      setSigningIn(false);
    }
  }

  return (
    <div className="hero-actions" id="registration">
      {!registrationClosed ? (
        <>
          <ApplyWithDevfolio />
          <p className="registration-next">then</p>
        </>
      ) : !eventStarted ? (
        <div className="registration-status">
          <p>Registration is closed. HackTU starts in</p>
          <Countdown {...countdown} />
        </div>
      ) : (
        <p className="registration-status">
          {eventEnded ? "Thank you for a wonderful event!" : "Hackathon is live!"}
        </p>
      )}
      <Link
        className="arcade-button"
        href="/submit"
        aria-busy={signingIn}
        onNavigate={(event) => {
          if (signingIn || user === null) {
            event.preventDefault();
            if (!signingIn) void signInAndContinue();
          }
        }}
      >
        {signingIn ? "Signing in…" : "Select a track"}
      </Link>
      {signInFailed && <p role="alert">Google sign-in didn’t finish. Try again and allow pop-ups if prompted.</p>}
    </div>
  );
}
