export function TeamSection() {
  return (
    <section className="flex flex-col">
      <span className="text-foreground/60 text-lg">Meet our team.</span>
      <h2 className="mt-1 text-balance font-medium text-xl">
        Meet Creevoo templates crafter.
      </h2>

      <span className="mt-6 border-border border-b-2 border-dashed" />

      <div className="mt-10 flex flex-col gap-6 text-foreground/60 leading-relaxed!">
        <p>
          Meet with our teams who loves to create beautiful and functional
          website templates. Our team is made up of designers and developers
          that working on different platforms and technologies.
        </p>
        <p>
          That's why we loves to share and crafting a templates that really work
          on different scenario and situations for business, personal, and
          commercial purpose. The team ensure that all templates working and
          well crafted to help your business and needs in the industry.
        </p>
      </div>

      <div className="mt-10 ml-2 flex flex-col">
        <a
          className="flex items-center gap-2 transition-all duration-300 hover:text-foreground/60"
          href={"https://nyomansunima.one"}
          rel="noopener"
          target="_blank"
        >
          <i className="fi fi-rr-circle-small" />
          Nyoman Sunima (Founder)
        </a>
      </div>
    </section>
  );
}
