import type { InfoDocumentContent } from "@/components/InfoDocument";

// Source text follows Howa_Problem_Statement_EN.docx.html in document order.
const HOWA1_INFO: InfoDocumentContent = {
  eyebrow: "by HOWA Co., Ltd.",
  title: "Theme: Reliable collection of manufacturing progress information",
  summary: "",
  sections: [],
  blocks: [
    {
      type: "heading",
      text: "1. Questions",
    },
    {
      type: "paragraph",
      text: "How can we reliably collect manufacturing milestone completion information in a custom press die manufacturing environment, while minimizing the workload of workers and managers and preventing missed entries?",
    },
    { type: "heading", text: "2. Why offering the questions?" },
    {
      type: "paragraph",
      text: "We manufacture custom automotive press dies. Progress information is currently collected through shop floor interviews twice a week and recorded manually in Excel. Workers recognize when their tasks are completed, but do not formally report completion. We need a reliable, efficient way to capture this information and prevent missed entries.",
    },
    { type: "heading", text: "3. What do you expect for students?" },
    {
      type: "table",
      headers: ["Key Words / Criteria", "Expectations"],
      rows: [
        ["Reliability", "Prevent missed completion records."],
        ["Usability", "Minimize worker and manager workload."],
        ["Practicality", "Fit actual shop floor conditions."],
        ["Cost-effectiveness", "Justify implementation and running costs."],
        ["Prototype", "Demonstrate the proposed mechanism."],
      ],
    },
    { type: "paragraph", text: "See the following pages for background and requirements." },
    { type: "heading", text: "Supporting information | Manufacturing milestones" },
    {
      type: "paragraph",
      text: "A press die is a tool used in a press machine to form automotive body panels from sheet metal. Each die is manufactured to individual specifications. The following codes indicate completed milestones, not the operation currently in progress.",
    },
    {
      type: "table",
      headers: ["Code", "Completion criteria"],
      rows: [
        ["Blank", "Not Started (initial status)."],
        ["D", "Design Completed and Material Received \u2014 Die drawings are complete and major materials have arrived: cast iron or steel die bodies, pads and blank holders. Often a first customer acceptance milestone."],
        ["F", "First Machining and Assembly Completed \u2014 Basic machining of die bodies and major components (bottom surfaces, seating surfaces and holes) is complete. Six-face-machined and drilled steel parts are assembled. Profile-machined pads are fitted into the body as required. The die is ready for form machining."],
        ["S", "Second Machining Completed \u2014 Form machining using CAD/CAM data is complete."],
        ["E", "Die Manufacturing Completed \u2014 Form surfaces are polished, required parts are installed and movements checked. The die is assembled and ready for press tryout. Second customer acceptance milestone."],
        ["R", "Die Refinement Completed \u2014 Based on tryout results, die defects are corrected and panel dimensions adjusted to meet specified tolerances. The die is ready for shipment. Third customer acceptance milestone."],
      ],
    },
    { type: "paragraph", text: "Status sequence: Blank \u2192 D \u2192 F \u2192 S \u2192 E \u2192 R. A status is not reversed when rework occurs. D, E and R are particularly important because of customer acceptance." },
    {
      type: "accordion-section",
      heading: "Supporting information | Current operations",
      tone: "blue",
      items: [
        { heading: "Production environment", text: "Approximately 150 dies are currently under management; the number varies. Multiple dies are manufactured in parallel. Upper and lower dies, pads and blank holders may be processed separately at different locations or machines." },
        { heading: "Identification", text: "Each die is identified by an internal die number. The number is recessed into castings during casting production or handwritten with a marker on steel." },
        { heading: "Current management", text: "A manager collects progress through shop floor interviews twice a week and records it in Excel. Detailed production schedules are not prepared; work is coordinated based on delivery dates. The task concerns actual progress, not schedule planning." },
        { heading: "Completion and handover", text: "Workers recognize completion of their own tasks, but there is no formal completion reporting or mandatory recording routine. It is believed that the next operator or an experienced worker checks the work before handover; the exact procedure remains to be verified." },
        { heading: "Available equipment", text: "Shop floor PCs are available for viewing drawings. No company mobile devices are currently provided. Personal mobile devices must not be used." },
        { heading: "Scope", text: "Collect information within HOWA. External suppliers are outside the scope, but completion information must be captured when outsourced work is received and reflected in the relevant milestone status." },
      ],
    },
    {
      type: "accordion-section",
      heading: "Supporting information | Requirements and deliverables",
      tone: "green",
      items: [
        { heading: "Reliable input", text: "Workers must record completion when they recognize it. Design a mechanism that prevents missed entries and makes reporting a dependable part of daily work, rather than relying on reminders or individual motivation." },
        { heading: "Timing and data", text: "Capture completion information at the time of completion; updating the management view once a day is sufficient. Record at least the die number, completed milestone and completion date. Distinguish individual task completion from completion of the entire die milestone." },
        { heading: "System design", text: "The existing Excel system need not be retained. Propose a new mechanism for collection, recording, aggregation and visualization. No specific technology is required." },
        { heading: "Costs", text: "There is no fixed budget ceiling. Estimate development, equipment and ongoing operating costs and explain the expected benefits." },
        { heading: "Expected deliverables", text: "A proposed solution, system architecture, shop floor operating procedure, mechanism for preventing missed entries, estimated costs and a prototype demonstrating feasibility. A production-ready system is not required." },
      ],
    },
    { type: "footer", text: "HOWA Co., Ltd. | Problem Statement" },
  ],
};

export default HOWA1_INFO;
