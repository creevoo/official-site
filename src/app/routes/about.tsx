import { AboutSection, MissionSection, TeamSection } from "@features/about";
import { generatedMetadata } from "@shared/libs";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: generatedMetadata({
      title: "About | Creevoo",
      description: "The team behind creevo and story of our journeys",
    }),
  }),
  component: PageComponent,
});

function PageComponent() {
  return (
    <div className="flex flex-col gap-20">
      <AboutSection />
      <MissionSection />
      <TeamSection />
    </div>
  );
}
