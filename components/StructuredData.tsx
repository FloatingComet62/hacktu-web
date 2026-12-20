import {
  FAQ,
  HACKATHON_DATE,
  HACKATHON_END_DATE,
  HACKATHON_VERSION,
  ORGANIZER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIALS,
  FOOTER_LINKS,
  VENUE_CITY,
  VENUE_NAME,
  VENUE_REGION,
} from "@/app/config";

const organizer = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organizer`,
  name: ORGANIZER_NAME,
  url: FOOTER_LINKS.about,
  email: SOCIALS.mail.replace("mailto:", ""),
  sameAs: [SOCIALS.instagram, SOCIALS.linkedin],
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} ${HACKATHON_VERSION}.0`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": organizer["@id"] },
    },
    organizer,
    {
      "@type": "Event",
      "@id": `${SITE_URL}/#event`,
      name: `${SITE_NAME} ${HACKATHON_VERSION}.0`,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      startDate: HACKATHON_DATE,
      endDate: HACKATHON_END_DATE,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      inLanguage: "en",
      location: {
        "@type": "Place",
        name: VENUE_NAME,
        address: {
          "@type": "PostalAddress",
          addressLocality: VENUE_CITY,
          addressRegion: VENUE_REGION,
          addressCountry: "IN",
        },
      },
      organizer: { "@id": organizer["@id"] },
      sponsor: { "@type": "Organization", name: "Major League Hacking", url: "https://mlh.io/" },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
