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
    <div className="flex flex-col">
      <div className="container mx-auto">
        <div className="mx-auto laptop:w-6/12 tablet:w-10/12 gap-20">
          <AboutSection />
          <MissionSection />
          <TeamSection />
        </div>
      </div>
    </div>
  );
}
