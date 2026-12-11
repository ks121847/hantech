import { createFileRoute } from "@tanstack/react-router";
import { Home } from "../components/site/home";
import { pageHead } from "../lib/hantech";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Geospatial Intelligence & Engineering",
      "Hantech provides geospatial data processing, surveying and engineering solutions for infrastructure organisations in India and internationally.",
    ),
  component: Home,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
