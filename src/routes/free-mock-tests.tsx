import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/LandingPage";
import { getLandingPage } from "@/content/landing/pages";
import { landingHead } from "@/lib/landing-seo";

const URL_PATH = "/free-mock-tests";

export const Route = createFileRoute("/free-mock-tests")({
  head: () => landingHead(URL_PATH),
  component: CampaignLandingPage,
});

function CampaignLandingPage() {
  return <LandingPage config={getLandingPage(URL_PATH)} />;
}
