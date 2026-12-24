"use client";

import Link from "next/link";
import {
  HACKATHON_DATE,
  HACKATHON_END_DATE,
  REGISTERATION_DEADLINE,
} from "@/app/config";
import { useCountdown } from "@/app/utils";
import ApplyWithDevfolio from "./ApplyWithDevfolio";
import Countdown from "./Countdown";

const registrationDeadline = Date.parse(REGISTERATION_DEADLINE);
const eventEndTime = Date.parse(`${HACKATHON_END_DATE}T23:59:59.999+05:30`);

export default function HeroRegistration() {
  const { now, isPassed: eventStarted, ...countdown } = useCountdown(HACKATHON_DATE);
  const registrationClosed = now >= registrationDeadline;
  const eventEnded = now > eventEndTime;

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
      <Link className="arcade-button" href="/submit">Select a track</Link>
    </div>
  );
}
