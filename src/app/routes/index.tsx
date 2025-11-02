import { HeroSection } from "@features/home";
import { generatedMetadata } from "@shared/libs";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: generatedMetadata({
      title:
        "Stunning Webflow, Framer, Wix, Html Website Templates & Components | Creevoo",
      description:
        "Kickstart your website with prebuilt templates with premium quality that easily to customise and support multiple platform includig framer, webflow, wordpress, shopify and custom code",
    }),
  }),

  component: PageComponent,
});

function PageComponent() {
  return (
    <div className="relative flex flex-col gap-36">
      <HeroSection />
    </div>
  );
}
