import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/request-quote")({
  head: () =>
    pageHead(
      "Request a Quote",
      "Discuss your project, data and engineering deliverables with Hantech.",
    ),
  component: () => <ContactPage quote />,
});
