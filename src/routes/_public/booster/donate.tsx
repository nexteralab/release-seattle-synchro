import { createFileRoute } from "@tanstack/react-router";
import { PageBlocks } from "#/features/site-blocks/page-blocks";
import { loadPageBlocks } from "#/features/site-blocks/designs";
import { usePageDraft } from "#/features/site-blocks/preview";
import { boosterDocsQueryOptions } from "#/features/booster/booster.service";
import { SEO_SEED, withSeo } from "#/lib/page-seo";

const PATH = "/booster/donate";
const SITE_URL = "https://seattlesynchro.com";
const PAGE_URL = `${SITE_URL}/booster/donate`;
const OG_IMAGE = `${SITE_URL}${SEO_SEED["/booster/donate"].image}`;
const TITLE = SEO_SEED["/booster/donate"].title;
const DESCRIPTION = SEO_SEED["/booster/donate"].description;
const KEYWORDS =
  "donate, Seattle Synchro donation, support artistic swimming, booster club, scholarship fund, swim team funding, charitable donation, nonprofit swim";

const SCHEMA_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  image: OG_IMAGE,
  inLanguage: "en-US",
  about: {
    "@type": "SportsOrganization",
    name: "Seattle Synchronized Swim Team Booster Club",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    nonprofitStatus: "Nonprofit501c3",
    taxID: "91-0890089",
  },
  potentialAction: {
    "@type": "DonateAction",
    name: "Donate to Seattle Synchro",
    target: PAGE_URL,
    recipient: {
      "@type": "SportsOrganization",
      name: "Seattle Synchro",
      url: SITE_URL,
    },
  },
});

export const Route = createFileRoute("/_public/booster/donate")({
  head: ({ match }) => withSeo(match, "/booster/donate", {
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { name: "keywords", content: KEYWORDS },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:site_name", content: "Seattle Synchro" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [{ type: "application/ld+json", children: SCHEMA_JSONLD }],
  }),
  // Secciones de Admin › Pages; los documentos (Admin › Booster) se precargan para su bloque.
  loader: async ({ context: { queryClient } }) => {
    await queryClient.ensureQueryData(boosterDocsQueryOptions);
    return loadPageBlocks(PATH);
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <PageBlocks blocks={usePageDraft(PATH, Route.useLoaderData())} />;
}
