import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "../components/site/legal";
import { pageHead } from "../lib/hantech";
export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("Privacy Policy", "How Hantech Engineering and Technology Pvt. Ltd. handles personal information."),
  component: PrivacyPage,
});
