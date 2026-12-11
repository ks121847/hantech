import { createFileRoute, notFound } from "@tanstack/react-router";
import { InsightArticle } from "../components/site/legal";
import { pageHead } from "../lib/hantech";
import { insights } from "../lib/insights";
export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const item = insights.find((x) => x.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Knowledge Centre",
      loaderData?.sections[0]?.body[0]?.slice(0, 155) ?? "Hantech Knowledge Centre article.",
    ),
  component: Page,
});
function Page() {
  const { slug } = Route.useParams();
  return <InsightArticle slug={slug} />;
}
