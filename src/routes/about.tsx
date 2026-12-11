import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Hantech",
      "Geospatial and engineering expertise, established in 2019 in New Delhi.",
    ),
  component: AboutPage,
});
