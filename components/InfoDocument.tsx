import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export type InfoDocumentSection = {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

export type InfoDocumentContent = {
  eyebrow: string;
  title: string;
  summary: string;
  sections: readonly InfoDocumentSection[];
  blocks?: readonly InfoDocumentBlock[];
};

type InfoDocumentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "footer"; text: string }
  | { type: "table"; headers: readonly string[]; rows: readonly (readonly string[])[] }
  | {
    type: "accordion-section";
    heading: string;
    tone: "blue" | "green";
    items: readonly {
      heading: string;
      text?: string;
      paragraphs?: readonly string[];
      table?: { headers: readonly string[]; rows: readonly (readonly string[])[] };
    }[];
  };

export default function InfoDocument({ content }: { content: InfoDocumentContent }) {
  return (
    <main className="info-document">
      <header className="info-document__header">
        <div className="page-width">
          <Link className="arcade-button arcade-button--small" href="/">
            <span aria-hidden="true">&larr;</span> Back to HackTU
          </Link>
          <h1 className="section-title">{content.title}</h1>
          <p className="info-document__eyebrow">{content.eyebrow}</p>
          {content.summary && <p className="info-document__summary">{content.summary}</p>}
        </div>
      </header>

      <article className="page-width site-section info-document__body">
        {content.blocks ? <DocumentBlocks blocks={content.blocks} /> : content.sections.map((section) => (
          <section className="info-document__card" key={section.heading} aria-labelledby={section.heading}>
            <h2 id={section.heading}>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}

function DocumentBlocks({ blocks }: { blocks: readonly InfoDocumentBlock[] }) {
  return blocks.map((block, index) => {
    if (block.type === "heading") {
      const id = `document-heading-${index}`;
      return <h2 className="info-document__block-heading" id={id} key={id}>{block.text}</h2>;
    }

    if (block.type === "paragraph") {
      return <p className="info-document__paragraph" key={`paragraph-${index}`}>{block.text}</p>;
    }

    if (block.type === "footer") {
      return <p className="info-document__footer" key={`footer-${index}`}>{block.text}</p>;
    }

    if (block.type === "accordion-section") {
      return (
        <section className={`info-document__section info-document__section--${block.tone}`} key={`section-${index}`} aria-labelledby={`section-heading-${index}`}>
          <div className="page-width">
            <h2 className="section-title" id={`section-heading-${index}`}>{block.heading}</h2>
            <Accordion type="multiple" defaultValue={block.items.map((item) => item.heading)} className="info-document__accordion">
              {block.items.map((item) => (
                <AccordionItem className="info-document__accordion-item" value={item.heading} key={item.heading}>
                  <AccordionTrigger className="info-document__accordion-trigger">{item.heading}</AccordionTrigger>
                  <AccordionContent className="info-document__accordion-content">
                    {item.text && <p>{item.text}</p>}
                    {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {item.table && <DocumentTable table={item.table} className="info-document__accordion-table" />}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      );
    }

    return <DocumentTable table={block} key={`table-${index}`} />;
  });
}

function DocumentTable({ table, className = "info-document__table" }: { table: { headers: readonly string[]; rows: readonly (readonly string[])[] }; className?: string }) {
  return (
    <div className="info-document__table-wrap">
      <table className={className}>
        <thead>
          <tr>{table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`}>{row.map((cell, cellIndex) => <td key={`cell-${cellIndex}`}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
