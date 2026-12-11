<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Hantech architecture
- Keep shared opaque navigation and footer in the root layout so all pages have identical navigation behavior.
- Keep site presentation in src/components/site and verified service/industry metadata in src/lib/hantech.ts to share content across navigation and detail pages.
- Service and industry detail routes validate slugs against the published catalogue and return not-found for unknown values, preventing fabricated pages.
- Spatial components live in src/components/spatial and load renderer code behind ClientOnly and React.lazy; retain SSR page content and static device fallbacks.
- Spatial rendering uses verified public elevation, mapped footprints and real LiDAR points; never relabel DEM samples as LiDAR or invent source classifications. Record every dataset and derivative in MEDIA_REGISTER.md.
- Use demand rendering, capped pixel density and explicit camera buttons; terrain wheel events must not trap page scrolling. Dispose programmatic geometry and textures on unmount.
- Comparison visuals must use the same source area or point set, with explicit labels; keep interpolation and coordinate transforms in src/lib/spatial-sample.ts and test them.
- Enquiries use direct email/phone channels (EnquiryChannels in src/components/site/legal.tsx); never link to the old Bolt deployment, and add a form only when it stores and delivers submissions.
- Knowledge Centre articles live in src/lib/insights.ts and render at /insights/$slug; unknown slugs return not-found.
- Stage overlays for the delivery story live in src/components/spatial/stage-overlays.tsx; derived terrain products (contours, profiles, D8 flow) live in src/lib/spatial-sample.ts with tests.
- Keep colors in semantic OKLCH tokens in src/styles.css and use responsive navigation before labels can wrap.
- Interactive homepage explorers live in home-interactive.tsx to keep the page composition separate from selection state.
- Map LiDAR labels using the dataset's documented taxonomy in src/lib/lidar-classes.ts, not generic LAS numbers, because project-specific classes differ.
- Autoplay has a visible pause button and starts only after checking reduced-motion preferences; load live spatial experiences when near the viewport to avoid offscreen GPU work.
