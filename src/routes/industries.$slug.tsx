import { createFileRoute, notFound } from "@tanstack/react-router";
import { IndustryPage } from "../components/site/content";
import { industries, pageHead } from "../lib/hantech";
export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const item = industries.find((x) => x.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Hantech",
      loaderData?.description ?? "Hantech geospatial and engineering solutions.",
    ),
  component: Page,
});
function Page() {
  const { slug } = Route.useParams();
  return <IndustryPage slug={slug} />;
}
