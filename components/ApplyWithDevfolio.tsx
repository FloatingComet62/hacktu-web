"use client";

import Script from "next/script";

export default function ApplyWithDevfolio() {
  return (
    <div className="devfolio-widget">
      <div
        className="apply-button"
        data-hackathon-slug="hacktu-8"
        data-button-theme="light"
        style={{ height: "44px", width: "312px" }}
      />
      <Script src="https://apply.devfolio.co/v2/sdk.js" strategy="afterInteractive" />
    </div>
  );
}
