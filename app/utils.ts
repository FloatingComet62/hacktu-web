"use client";

import { useEffect, useState } from "react";

export function useCountdown(endTime: string) {
  const [remaining, setRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
    now: 0,
  });

  useEffect(() => {
    const end = Date.parse(endTime);
    const update = () => {
      const now = Date.now();
      const difference = end - now;
      const totalSeconds = Math.max(0, Math.ceil(difference / 1000));

      setRemaining({
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor(totalSeconds / 3600) % 24,
        minutes: Math.floor(totalSeconds / 60) % 60,
        seconds: totalSeconds % 60,
        isPassed: difference <= 0,
        now,
      });
    };

    const firstUpdate = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(firstUpdate);
      window.clearInterval(interval);
    };
  }, [endTime]);

  return remaining;
}
