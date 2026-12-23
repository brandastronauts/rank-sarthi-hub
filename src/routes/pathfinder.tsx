import { createFileRoute } from "@tanstack/react-router";
import { PathfinderPage } from "@/components/pathfinder/PathfinderPage";
import { pathfinderHead } from "@/lib/pathfinder-seo";

export const Route = createFileRoute("/pathfinder")({
  head: () => pathfinderHead("en"),
  component: () => <PathfinderPage lang="en" />,
});
