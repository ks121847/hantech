import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/industries/")({
  head: () =>
    pageHead(
      "Industry Solutions",
      "Geospatial intelligence for infrastructure, natural resources and specialised industries.",
    ),
  component: IndustriesPage,
});
