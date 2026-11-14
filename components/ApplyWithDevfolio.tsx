"use client";

import Script from "next/script";
import { Button } from "./ui/button";
import { SUBMISSION_PORTAL_LINK } from "@/app/config";

export default function ApplyWithDevfolio() {
  return (
    <div className="flex flex-col items-center">
      <div
        className="apply-button"
        data-hackathon-slug="hacktu-8"
        data-button-theme="light"
        style={{
          height: "44px",
          width: "312px",
        }}
      />

      {/*<div className="font-[Nippo-Variable]">then</div>
      <Button onClick={() => open(SUBMISSION_PORTAL_LINK)} className="font-[Nippo-Variable]">
        Submit your idea
	</Button>*/}

      <Script
        src="https://apply.devfolio.co/v2/sdk.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
