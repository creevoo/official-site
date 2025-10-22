import { ContactItem } from "./contact-item";

export function ContactSection() {
  return (
    <section className="flex flex-col">
      <h2 className="text-balance font-medium text-xl">
        Let's talk, we're here to help
      </h2>
      <p className="mt-3 tablet:text-balance text-pretty text-foreground/60 leading-relaxed!">
        We're help to help you with your project, so contact us with questions,
        feedback, or just to say hi.
      </p>

      <div className="mt-10 flex">
        <ul className="flex flex-col gap-2">
          <ContactItem href={"mailto:nyomansunima@gmail.com"}>
            Send me email
          </ContactItem>
          <ContactItem href={"https://x.com/nyomansunima"}>
            Connect on twitter
          </ContactItem>
        </ul>
      </div>
    </section>
  );
}
