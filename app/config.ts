export const HACKATHON_VERSION = 8;
export const SUBMISSION_PORTAL_LINK = "https://hacktu.ccstiet.com/submit";
export const HACKATHON_DATE_FMT = "6–7 February";
export const HACKATHON_DATE_NO_TIME = "2027-02-06";
export const HACKATHON_DATE = "2027-02-06T05:30:00Z";
export const HACKATHON_END_DATE = "2027-02-07";
export const REGISTERATION_DEADLINE_INCLUSIVE_DAY = "2027-01-18";
export const REGISTERATION_DEADLINE = "2027-01-18T18:30:00Z";
export const REGISTERATION_DEADLINE_FMT = "January 18 2027";
export const YEAR = "2027";
export const SITE_URL = "https://hacktu.ccstiet.com".replace(/\/$/, "");
export const SITE_NAME = "HackTU";
export const ORGANIZER_NAME = "Creative Computing Society";
export const VENUE_NAME = "Thapar Institute of Engineering and Technology";
export const VENUE_SHORT_NAME = "Thapar Institute";
export const VENUE_CITY = "Patiala";
export const VENUE_REGION = "Punjab";
export const TEAM_SIZE = "3-5";
export const SITE_DESCRIPTION = `HackTU ${HACKATHON_VERSION}.0 is an MLH Official in-person hackathon on ${HACKATHON_DATE_FMT} ${YEAR} at ${VENUE_NAME}, ${VENUE_CITY}, organized by ${ORGANIZER_NAME}. Teams of ${TEAM_SIZE} students compete for cash prizes across six tracks.`;
export const CONTACT_DETAILS = "+91 7388878724 +91 7821800212 ccs@thapar.edu";
export const NAVBAR = [
  n("About", "#aboutus"),
  n("Prizes", "#prizes"),
  n("Tracks", "#tracks"),
  n("Sponsors", "#sponsor"),
  n("FAQs", "#faq"),
  n("Contact", "#footer"),
]
export const TRACKS = [
  t("Defence Tech and Cyber Frontiers", "Explore defence technology, cybersecurity, secure communications and digital resilience. Build innovative solutions that safeguard people, institutions and critical infrastructure."),
  t("Life Tech, Human Evolution and Smart Living", "Reimagine everyday life through healthcare, biotechnology, education, accessibility, sustainability and smart cities. Develop solutions for a healthier, smarter and more inclusive future."),
  t("Hardware, Robotics and Drone Technology", "Take innovation beyond the screen through hardware, robotics, IoT, embedded systems and drone technology. Transform ideas into intelligent devices and tangible engineering solutions."),
  t("Gaming and Extended Reality", "Redefine digital experiences through game development, AR, VR and mixed reality. Create immersive worlds, interactive simulations and engaging experiences across diverse domains."),
  t("Industrial Automation and Smart Workspaces", "Transform industries and workplaces through intelligent automation, process optimization and digital transformation. Build solutions that enhance productivity, operational efficiency and resource utilization."),
  t("Open Innovation", "Break conventional boundaries and explore ideas beyond predefined domains. Leverage emerging technologies and interdisciplinary approaches to solve real-world challenges through creative and impactful solutions."),
] as Track[];
export const SPONSORED_TRACKS = [
  st("Reliable Manufacturing Progress Tracking", "Develop a reliable and cost-effective system to capture and monitor manufacturing milestone completion in custom press die production. The solution should prevent missed entries, reduce manual reporting, minimize employee workload and improve manufacturing progress visibility.",
    "Howa Co., Ltd.",
    [
      { link: "https://docs.google.com/document/d/14pW0sBAkrF3S9X04FyA9w5tbL3ncVLQ_/edit?usp=drive_link&ouid=100526986639117910876&rtpof=true&sd=true ", label: "More Info" }
    ]
  ),

  st("Glove Detection and Rotation Interlock System", "Develop an intelligent safety system that detects individuals wearing work gloves within hazardous machine zones and prevents unsafe spindle rotation. The solution should ensure reliable detection, fail-safe operation and compatibility with existing industrial machinery to enhance workplace safety.",
    "Howa Co., Ltd.",
    [
      { link: "https://docs.google.com/document/d/1BQk1qH67QGnfflGpgC7i0NUz6V5HiAoy/edit?usp=sharing&ouid=100526986639117910876&rtpof=true&sd=true ", label: "More Info" }
    ]
  ),
] as SponsorTrack[];
const RUPEE_SYMBOL = "₹";
const prize_value = [70, 45, 30, 10, 10, 15];
export const PRIZES = [
  p("1st", pv(0)),
  p("2nd", pv(1)),
  p("3rd", pv(2)),
  p("All First Years Team", pv(3)),
  p("All Girls Team", pv(4)),
  p("Howa Co., Ltd.", pv(5)),
] as Prize[];
export const PRIZES_NOTE = "There will be 1 Howa Prize Winner. The Howa Prize Winner is still eligible to win top 3 prizes";
export const PPI_NOTE = "Howa Co., Ltd. is offering PPI Opportunity to the participants";
export const TIMELINE = [
  q("Track Release", "Get ready to innovate! We've revealed the hackathon tracks, each designed to spark creativity and tackle real-world challenges. Gear up to choose your path and make a difference!", "2026-12-17"),
  q("Idea Submission", "Submit your innovative ideas, as we have limited seats! We're reviewing submissions as they come in, and you'll be notified about your selection status through mail. Don't miss your chance to join HackTU!", "2026-12-25", REGISTERATION_DEADLINE_INCLUSIVE_DAY),
  q("Hackathon", "The hackathon begins at 11:00 A.M. Teams must be present at the venue to participate in the hackathon. We look forward to welcoming you at Thapar Institute of Engineering and Technology, Patiala", HACKATHON_DATE_NO_TIME, HACKATHON_END_DATE),
] as TimelineItem[];
export const FAQ = [
  f("What is a Hackathon?", "A hackathon is an event, usually hosted by a tech company or organization, where programmers get together for a short period of time to collaborate on a project (usually a website or an app)."),
  f("Who is eligible to participate?", "Any student pursuing a college degree can participate."),
  f("It is my first hackathon, what's something I should know?", "Hackathons aren't just about winning (though that's always exciting!); they're incredible opportunities to network and connect with like-minded people (many of our community core members first met at hackathons). Whether you win or lose, you're guaranteed to learn something valuable. Approach it with a mindset of growth and discovery, and we promise you'll have a great time!"),
  f("What is the Round 0 / Checkpoint 0?", "Round 0 is the preliminary round for this hackathon, where participants are required to submit a PowerPoint presentation (PPT) outlining their idea or solution. The evaluation of these submissions will determine eligibility for offline participation in the hackathon."),
  // f("Where and how do I submit my PPT for Round 0?", `You can submit your PPT for Round 0 by visiting ${SUBMISSION_PORTAL_LINK}. Follow the instructions on the portal to upload your submission before the deadline, i.e. ${REGISTERATION_DEADLINE_FMT}, 11:59 p.m. Ensure your file meets the required guidelines for successful submission.`),
  f("Where is it being held?", `HackTU ${HACKATHON_VERSION}.0 is a Physical Hackathon. You will have to attend the hackathon in offline mode at Thapar Institute of Engineering and Technology, Patiala, Punjab. Necessary information will be provided to participants through their registered mail.`),
  f("Can we participate individually?", "No, we firmly believe in the power of collaborative learning and encourage participants to form teams (3-5). Join forces, amplify your skills, and embark on a collective journey of innovation at our upcoming event!"),
  f("Will there be food arrangements?", "We've got you covered with delicious meals and refreshing treats to keep your energy high throughout the event. Your sustenance is as important to us as your creativity! Rest assured, your well-being is our priority."),
  f("I've already applied but my application status is still pending", "Be patient, we've got so many registrations, we are still in the process of accepting teams, just hold on for some time."),
  f("Can I use a project that was previously built for a hackathon?", "No, you cannot use a project that was previously built. All hackathon projects must be created from scratch during the event's timeline to ensure fairness and creativity. Additionally, all participants must comply with the MLH Code of Conduct to maintain a positive and inclusive environment."),
  f("What if I feel sleepy during the Hackathon?", "We will try our best to have engaging activities at every hour but just incase you lose it all, we'll have you covered with special resting zones. Otherwise feel free to have a quick nap at your desk"),
  f("I got selected!, what do I have to bring?", "Check-in timing is strictly 9:30 AM to 10:45 AM. Bring your valid ID cards (e.g. Aadhar Card, College ID card), it is essential for entering the venue"),
  f("Curious about something else?", `Contact us at: ${CONTACT_DETAILS}`)
] as { question: string, answer: string }[]
export const FOOTER_LINKS = {
  about: "https://www.ccstiet.com/",
  privacy: "https://github.com/MLH/mlh-policies/blob/main/privacy-policy.md",
  codeofcontact: "https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md",
  termsandconditions: "https://github.com/MLH/mlh-policies/blob/main/contest-terms.md",
} as const;
export const SOCIALS = {
  mail: "mailto:ccs@thapar.edu",
  instagram: "https://www.instagram.com/ccs_tiet/",
  linkedin: "https://www.linkedin.com/company/ccs-tiet/posts/_feedView=all",
  //whatsapp: "https://chat.whatsapp.com/D4SQJXJDdPr7KD2tcPUAZx",
  discord: "http://url.ccstiet.com/discord",
} as const;
type Sponsor = {
  link: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  alt?: string;
  symbolOnly?: boolean;
};

export const SPONSORS: Record<string, Sponsor[]> = {
  "Hackathon Partner": [
    { link: "https://mlh.io/", name: "Major League Hacking", logo: "/sponsors/mlh.svg", width: 311, height: 131 },
  ],
  "Power Sponsor": [
    { link: "https://www.kk-houwa.co.jp/", name: "Howa", logo: "/sponsors/howa.webp", width: 616, height: 128 },
  ],
  "Platform Partner": [
    { link: "https://devfolio.co/", name: "Devfolio", logo: "/sponsors/devfolio.webp", width: 616, height: 128, alt: "DEVFOLIO LOGO" },
  ],
  "Associate Sponsor": [
    { link: "https://codecrafters.io", name: "CodeCrafters", logo: "/sponsors/codecrafters.svg", width: 27, height: 19, symbolOnly: true },
  ],
  // this is intentional, not a mistake, this is done so that the sponsor is on a different block
  "Associate Sponsor ": [
    { link: "https://n8n.io", name: "N8N", logo: "/sponsors/n8n.svg", width: 27, height: 19, symbolOnly: true },
  ],
};
export const SPONSOR_COLORS: Record<string, string> = {
  "Hackathon Partner": "var(--tile-pink)",
  "Platform Partner": "var(--tile-blue)",
  "Power Sponsor": "var(--tile-green)",
  "Associate Sponsor": "var(--tile-purple)",
  "Associate Sponsor ": "var(--tile-purple)",
};
export const SPONSOR_PACKET = "https://drive.google.com/file/d/1yw9vDo41PjE309vj6tjFnPKELxVcyM_o/view?usp=sharing";

export type SponsorTrack = {
  name: string;
  description: string;
  sponsor: string;
  attachments: { link: string; label: string }[];
};
export type Track = {
  name: string;
  description: string;
};
export type Prize = {
  name: string;
  amount: string;
};
export type TimelineItem = {
  title: string;
  description: string;
  start_date: Date;
  end_date: Date;
};

function f(question: string, answer: string) {
  return { question, answer };
}
function t(name: string, description: string) {
  return { name, description };
}
function p(name: string, amount: string) {
  return { name, amount };
}
function st(name: string, description: string, sponsor: string, attachments: { link: string; label: string }[]) {
  return { name, description, sponsor, attachments };
}
function q(title: string, description: string, start_date: string, end_date?: string) {
  return { title, description, start_date: new Date(start_date), end_date: new Date(end_date || start_date) };
}
function n(name: string, link: string) {
  return { name, link }
}
function pv(index: number) {
  return `${RUPEE_SYMBOL}${(prize_value[index] * 1000).toLocaleString("en-IN")}`;
}
