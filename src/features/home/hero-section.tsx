import { WaitlistForm } from "@features/newsletter";

export function HeroSection() {
  return (
    <section className="container relative mx-auto">
      <div className="flex flex-col items-center px-5 tablet:px-0 py-20">
        <span className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-green-600 text-sm">
          <i className="fi fi-sr-bell" />
          Join waiting list now
        </span>

        <h2 className="mt-10 text-balance text-center font-medium tablet:text-5xl text-4xl leading-tight tracking-tight">
          Premium websites
          <br />
          templates
        </h2>

        <p className="mt-10 laptop:w-4/12 tablet:w-8/12 text-pretty text-center text-foreground/60 leading-7">
          Beautifully crafted templates for your landing page, blog, portfolio
          and business sites. Join the waiting list now.
        </p>

        <div className="mt-16 flex laptop:w-4/12 tablet:w-8/12 w-full flex-col items-center gap-6">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
