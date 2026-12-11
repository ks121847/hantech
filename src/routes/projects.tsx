import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "../components/site/content";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "Projects & Capabilities",
      "Technical media and geospatial delivery capabilities from Hantech.",
    ),
  component: ProjectsPage,
});
