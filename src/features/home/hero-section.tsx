import { WaitlistForm } from "@features/newsletter";
import { SectionLabel } from "@shared/components";

export function HeroSection() {
  return (
    <section className="container relative mx-auto">
      <div className="flex flex-col items-center px-5 tablet:px-0 py-20">
        <div className="flex items-center gap-2">
          <SectionLabel>
            <i className="fi fi-sr-heart text-pink-500" />
            Unlimited inspiration for creator
          </SectionLabel>
        </div>

        <h2 className="mt-10 text-balance text-center font-semibold tablet:text-6xl text-4xl leading-tight">
          The creator library of <br className="tablet:inline-flex hidden" />
          templates & components
        </h2>

        <p className="mt-10 tablet:w-6/12 text-pretty text-center text-foreground/60 leading-7">
          Beautifully crafted templates and components for your landing page,
          blog, portfolio and business sites. Built into different platforms.
          Easy to use and customize.
        </p>

        <div className="mt-16 flex tablet:w-4/12 w-full flex-col items-center gap-6">
          <p>Join the waiting list. No spam, no shit.</p>
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
