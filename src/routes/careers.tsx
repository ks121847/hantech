import { createFileRoute } from "@tanstack/react-router";
import { CareersPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/careers")({
  head: () => pageHead("Careers", "Explore geospatial and engineering opportunities with Hantech."),
  component: CareersPage,
});
