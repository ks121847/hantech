import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead(
      "Our Services",
      "Explore Hantech’s geospatial, surveying, engineering and visualisation capabilities.",
    ),
  component: ServicesPage,
});
