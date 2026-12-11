import { createFileRoute } from "@tanstack/react-router";
import { QualityPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/quality-data-security")({
  head: () =>
    pageHead(
      "Quality & Data Security",
      "Specification-led reviews, documentation and responsible data handling.",
    ),
  component: QualityPage,
});
