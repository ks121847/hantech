import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/insights/")({
  head: () =>
    pageHead(
      "Knowledge Centre",
      "Practical reading on geospatial technology and production workflows.",
    ),
  component: InsightsPage,
});
