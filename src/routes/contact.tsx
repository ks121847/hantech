import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead("Contact Hantech", "Connect with Hantech’s geospatial and engineering team."),
  component: ContactPage,
});
