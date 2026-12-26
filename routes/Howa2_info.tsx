import type { InfoDocumentContent } from "@/components/InfoDocument";

// Source text follows Howa_Glove_Interlock_EN.docx.html in document order.
const HOWA2_INFO: InfoDocumentContent = {
  eyebrow: "by HOWA Co., Ltd.",
  title: "Development of a Glove Detection and Rotation Interlock System for Machine Tools",
  summary: "",
  sections: [],
  blocks: [
    {
      type: "heading",
      text: "1. Questions",
    },
    {
      type: "paragraph",
      text: "Develop a system that prevents spindle rotation when anyone wearing work gloves is within the hazardous zone of a machine tool. Target equipment: conventional lathes and radial drilling machines.",
    },
    { type: "heading", text: "2. Why offering the questions?" },
    {
      type: "paragraph",
      text: "Die manufacturing involves machine tools with exposed rotating parts. Although wearing gloves during such operations is prohibited, the following accidents occurred at our company:",
    },
    { type: "paragraph", text: "2023: A glove became entangled in a conventional lathe, causing a bone fracture.\n2026: A glove became entangled in a radial drilling machine, resulting in the loss of two fingers." },
    { type: "paragraph", text: "Safety training and warning signs alone have not prevented these accidents. We seek a technical solution that does not rely solely on operator attention." },
    { type: "paragraph", text: "This challenge also gives students an opportunity to consider workplace safety through actual industrial accidents and explore technical solutions." },
    { type: "heading", text: "3. What do you expect for students?" },
    { type: "paragraph", text: "Build a prototype demonstrating glove detection and spindle rotation control. Detection and control technologies are not prescribed." },
    {
      type: "table",
      headers: ["Key Words / Criteria", "Expectations"],
      rows: [
        ["Detection", "Continuously monitor everyone in the hazardous zone. Detect ordinary knitted work gloves, including single-hand use, without special gloves, tags or markers."],
        ["Interlock", "Inhibit starting when gloves are worn in the zone. During rotation, stop before hazardous contact can occur."],
        ["Fail-safe behavior", "Inhibit rotation or stop safely on uncertainty, faults or communication failure. No automatic restart after clearance."],
        ["Practicality", "Retrofit existing machines; minimize disruption and extra routine actions. Display inhibit reasons and prevent easy bypass."],
        ["Cost and originality", "No fixed cost ceiling. Evaluate reasonable installation and maintenance costs and originality."],
      ],
    },
    {
      type: "accordion-section",
      heading: "Appendix A: Working Environment and Demonstration",
      tone: "blue",
      items: [
        { heading: "Working environment", paragraphs: ["Consider glove colors, shapes, materials, oil stains, grip coatings, lighting and shadows, occlusion by equipment or workpieces, multiple people, and gloves placed nearby rather than worn.", "Determine the monitoring zone based on machine geometry, human approach speed, detection and control response times, and time to complete stop."] },
        { heading: "Required behavior", table: { headers: ["Condition", "Required behavior"], rows: [["No gloves worn; safe conditions confirmed", "Rotation permitted by normal start command"], ["Gloves worn (including one hand or one of multiple people)", "Start inhibited"], ["Gloved person approaches or puts on gloves during rotation", "Safe stop before hazardous contact"], ["Uncertainty, fault or communication failure", "Inhibit or safe stop"], ["Inhibit condition cleared", "No automatic restart"]] } },
        { heading: "Demonstration safety", text: "No connection to actual machine tools is required. Demonstrate using a safely enclosed small motor or equivalent simulator." },
      ],
    },
    {
      type: "accordion-section",
      heading: "Appendix B: Verification, Deliverables and Safety",
      tone: "green",
      items: [
        { heading: "Verification", table: { headers: ["Verification item", "Measurement"], rows: [["Miss rate", "Proportion of glove-wearing trials missed"], ["False positive rate", "Proportion of non-wearing trials falsely flagged"], ["Detection time", "Target appearance to detection"], ["Control response", "Detection to stop command"], ["Stopping time", "Stop command to standstill"], ["Total response", "Target appearance to standstill"], ["Fault behavior", "Behavior under uncertainty, faults and communication loss"]] } },
        { heading: "Reporting and deliverables", paragraphs: ["Report test conditions, trial counts and numerical results. Evaluation covers safety, missed detections, response, reliability, usability, retrofit feasibility, cost and originality, with priority on safety and preventing missed detections.", "Submit system architecture and operating principles, test results, proposed retrofit method, limitations and improvements, and estimated installation cost."] },
        { heading: "Safety", text: "The prototype is for feasibility testing, not a validated safety device. Never bring hands or gloves near hazardous rotating parts during tests. Actual deployment requires a separate safety assessment and validation. The system does not replace existing guards or safety measures." },
      ],
    },
    { type: "footer", text: "HOWA Co., Ltd. | Problem Statement" },
  ],
};

export default HOWA2_INFO;

