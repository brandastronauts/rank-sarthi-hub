import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/LandingPage";
import { getLandingPage } from "@/content/landing/pages";
import { landingHead } from "@/lib/landing-seo";

const URL_PATH = "/jee-main-mock-test";

export const Route = createFileRoute("/jee-main-mock-test")({
  head: () => landingHead(URL_PATH),
  component: CampaignLandingPage,
});

function CampaignLandingPage() {
  return <LandingPage config={getLandingPage(URL_PATH)} />;
}
