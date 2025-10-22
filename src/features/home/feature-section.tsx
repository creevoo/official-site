import { SectionLabel } from "@shared/components";

type Feature = {
  title: string;
  description: string;
  icon: string;
};

type FeatureItemProps = {
  feature: Feature;
};

const features: Feature[] = [
  {
    title: "Responsive design",
    description:
      "Every website template is built with responsive design in mind. It will look great on all devices.",
    icon: "fi fi-rr-laptop-mobile",
  },
  {
    title: "Multi platform supported",
    description:
      "Get free website templates for your landing page, blog, portfolio and business",
    icon: "fi fi-rr-vector",
  },
  {
    title: "Modern and customizable designs",
    description:
      "Craft with the latest design trends and create a unique website that stands out.",
    icon: "fi fi-rr-ruler-triangle",
  },
  {
    title: "Easy to use",
    description:
      "Get free website templates for your landing page, blog, portfolio and business",
    icon: "fi fi-rr-pencil",
  },
  {
    title: "Free updates",
    description:
      "Templates are updated regularly to ensure that they are always up-to-date and provide the best possible experience.",
    icon: "fi fi-rr-refresh",
  },
  {
    title: "24/7 support",
    description:
      "You can get full support from the creators of this website template.",
    icon: "fi fi-rr-phone-call",
  },
];

function FeatureItem({ feature }: FeatureItemProps) {
  const { title, description, icon } = feature;
  return (
    <div className="hover:-translate-y-1 relative col-span-1 flex cursor-pointer flex-col border-border border-l pl-4 transition-all duration-300">
      <h3 className="flex items-center gap-2 font-medium">
        <i className={`${icon}`} />
        {title}
      </h3>
      <p className="mt-2 text-foreground/60 text-sm">{description}</p>
      <span className="-left-[1px] absolute top-1 h-4 w-[2px] rounded-full bg-primary" />
    </div>
  );
}

export function FeatureSection() {
  return (
    <section className="flex flex-col">
      <div className="flex items-center gap-2">
        <SectionLabel>Core features</SectionLabel>
      </div>
      <h2 className="mt-4 text-balance font-medium text-xl">
        Craft website faster
        <br />
        and smarter
      </h2>
      <p className="mt-3 tablet:text-balance text-pretty text-foreground/60 leading-relaxed!">
        Complete projects 10x faster, take on more clients, and free up your
        time to work on more important things.
      </p>

      <div className="mt-10 grid grid-cols-1 tablet:grid-cols-2 gap-x-3 gap-y-10">
        {features.map((feat, i) => (
          <FeatureItem feature={feat} key={i} />
        ))}
      </div>
    </section>
  );
}
