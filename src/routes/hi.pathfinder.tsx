import { createFileRoute } from "@tanstack/react-router";
import { PathfinderPage } from "@/components/pathfinder/PathfinderPage";
import { pathfinderHead } from "@/lib/pathfinder-seo";

export const Route = createFileRoute("/hi/pathfinder")({
  head: () => pathfinderHead("hi"),
  component: () => <PathfinderPage lang="hi" />,
});
