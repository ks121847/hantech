import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServicePage } from "../components/site/content";
import { services, pageHead } from "../lib/hantech";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const item = services.find((x) => x.slug === params.slug);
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
  return <ServicePage slug={slug} />;
}
