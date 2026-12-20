import { FAQ } from "@/app/config";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export default function FAQs() {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="page-width site-section faq-layout">
        <h2 id="faq-title" className="section-title">FAQs</h2>
        <Accordion type="single" collapsible className="faq-list">
          {FAQ.map(({ question, answer }) => (
            <AccordionItem className="faq-item" value={question} key={question}>
              <AccordionTrigger className="faq-trigger">{question}</AccordionTrigger>
              {/* forceMount keeps answers in the server-rendered HTML (closed panels stay `hidden`) so crawlers and AI engines can read them. */}
              <AccordionContent className="faq-answer" forceMount>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
