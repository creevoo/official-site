import { Accordion, SectionLabel } from "@shared/components";
import type { FAQData } from "./faq-item";
import { FAQItem } from "./faq-item";

const faqs: FAQData[] = [
  {
    question: "What platforms are available in each template?",
    answer:
      "Most of our templates are available on popular platforms like Webflow, Framer, and Wix. We also offer templates for platforms like Next.js, React, and Tailwind CSS.",
  },
  {
    question: "Can I use these templates for commercial projects?",
    answer:
      "Yes, our templates are licensed for both personal and commercial use. However, redistribution or resale of the templates as-is is prohibited. Please review the specific licensing terms included with each template for more details.",
  },
  {
    question: "Do you offer template customization services?",
    answer:
      "Yes, we provide customization services to help you tailor templates to your specific needs. If you’re interested, please reach out to us through our support page with your project details.",
  },
  {
    question: "Do templates come with updates?",
    answer:
      "Yes, we provide updates for templates to ensure compatibility with platform changes or to fix issues. Updates are delivered automatically for templates purchased from platforms like Webflow or Framer.",
  },
  {
    question: "Are the templates SEO-friendly?",
    answer:
      "Yes, our templates are optimized for SEO, including proper semantic structure, meta tags, and fast load times to ensure better search engine rankings.",
  },
];

export function FAQSection() {
  return (
    <section className="flex flex-col">
      <div className="flex items-center gap-2">
        <SectionLabel>FAQ</SectionLabel>
      </div>
      <h2 className="mt-4 text-balance font-medium text-xl">
        Most asked questions
        <br />
        by folks
      </h2>
      <p className="mt-3 text-pretty text-foreground/60 leading-relaxed! target:text-balance">
        Get answers to commonly asked questions.
      </p>

      <div className="mt-10 flex items-center">
        <Accordion
          className="flex w-full flex-col gap-2"
          collapsible={true}
          type="single"
        >
          {faqs.map((faq, index) => (
            <FAQItem faq={faq} key={index} position={index + 1} />
          ))}
        </Accordion>
      </div>
    </section>
  );
}
