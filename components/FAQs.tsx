import { FAQ } from "@/app/config";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export default function FAQs() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="page-width site-section faq-layout">
        <h2 id="faq-title" className="section-title">FAQs</h2>
        <Accordion
          type="multiple"
          defaultValue={FAQ.map(({ question }) => question)}
          className="faq-list"
        >
          {FAQ.map(({ question, answer }) => (
            <AccordionItem className="faq-item" value={question} key={question}>
              <AccordionTrigger className="faq-trigger">{question}</AccordionTrigger>
              {/* The default-open state includes answers in the initial HTML for search and AI crawlers. */}
              <AccordionContent className="faq-answer">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
