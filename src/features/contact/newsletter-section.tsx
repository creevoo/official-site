export function NewsletterSection() {
  return (
    <section className="flex flex-col">
      <h2 className="text-balance font-medium text-xl">
        Subscribe to our newsletter
      </h2>
      <p className="mt-3 tablet:text-balance text-pretty text-foreground/60 leading-relaxed!">
        Get the latest updates, tips, and exclusive offers from creevoo. So stay
        update while we're build something.
      </p>

      <div className="mt-10 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="flex cursor-pointer items-center gap-2 text-foreground/60 text-sm transition-all duration-300 hover:text-foreground">
            <i className="fi fi-rr-check-circle text-green-600" />
            Weekly updates
          </span>
          <span className="flex cursor-pointer items-center gap-2 text-foreground/60 text-sm transition-all duration-300 hover:text-foreground">
            <i className="fi fi-rr-check-circle text-green-600" />
            Exclsusive content
          </span>
          <span className="flex cursor-pointer items-center gap-2 text-foreground/60 text-sm transition-all duration-300 hover:text-foreground">
            <i className="fi fi-rr-check-circle text-green-600" />
            Early access for feature
          </span>
        </div>
      </div>
    </section>
  );
}
