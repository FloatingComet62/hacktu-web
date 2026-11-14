"use client";

import {
  NORMAL_SPONSOR,
  SOCIALS,
  SPONSOR_PACKET,
  SPONSORS,
} from "@/app/config";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useWidthCutoff } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Card } from "./ui/card";

const SHADOWCOLOR = ["red", "yellow", "green", "blue", "purple"];

export default function Sponsor() {
  const verySmall = useWidthCutoff(484);
  const twoColumns = useWidthCutoff(632);
  const aBitSmall = useWidthCutoff(1000);

  return (
    <div id="sponsor" className="flex flex-col items-center">
      <div
        className={cn(
          "font-[Nippo-Variable] mb-16",
          verySmall ? "text-6xl" : "text-8xl",
        )}
      >
        Sponsors
      </div>

      <div
        className={cn(
          "flex flex-col w-[100vw] gap-15 justify-evenly items-center text-center",
          verySmall ? "p-2" : "p-8",
        )}
      >
        <div className="flex flex-col gap-4">
          {Object.entries(SPONSORS).map(([title, sponsors], i) => (
            <Card
              key={title}
              className={cn(
                "flex flex-col gap-4 p-4 justify-center",
                aBitSmall ? "w-[90vw]" : "w-[50vw]",
              )}
            >
              {title !== NORMAL_SPONSOR && (
                <div className="text-4xl font-[Nippo-Variable]">
                  {title}
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-4">
                {sponsors.map(({ image_link, link, name, alt }, j) => (
                  <Card
                    key={`sponsor-${name}`}
                    className={cn(
                      "flex shrink-0 items-center justify-center p-8 min-w-0",
                      twoColumns
                        ? "w-full"
                        : "w-[calc(33.333333%_-_0.666667rem)]",
                      SHADOWCOLOR[(i + j) % SHADOWCOLOR.length] +
                        "shadow",
                    )}
                  >
                    <Link
                      href={link}
                      className="flex w-full items-center justify-center"
                    >
                      <Image
                        src={image_link}
                        width={600}
                        height={400}
                        alt={alt ?? name}
                        className="h-auto w-full object-contain"
                      />
                    </Link>
                  </Card>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/*
        <div
          className={cn(
            "flex flex-col gap-4 font-[Nippo-Variable]",
            verySmall ? "w-[90vw]" : "",
          )}
        >
          <div className={cn(verySmall ? "text-3xl" : "text-6xl")}>
            Looking to Sponsor?
          </div>
          <div className={cn(verySmall ? "text-2xl" : "text-4xl")}>
            See our sponsor packet below and reach out to us
          </div>
          <Link href={SOCIALS.mail} className="text-2xl underline">
            here!
          </Link>
          <Link href={SPONSOR_PACKET}>
            <Button
              className={cn(
                "h-auto p-4 cursor-pointer w-full",
                verySmall ? "text-3xl" : "text-5xl",
              )}
            >
              Sponsor Packet
            </Button>
          </Link>
        </div>
        */}
      </div>
    </div>
  );
}
