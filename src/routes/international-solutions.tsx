import { createFileRoute } from "@tanstack/react-router";
import { GlobalPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/international-solutions")({
  head: () =>
    pageHead(
      "Global Solutions",
      "Remote geospatial and engineering production support for international partners.",
    ),
  component: GlobalPage,
});
