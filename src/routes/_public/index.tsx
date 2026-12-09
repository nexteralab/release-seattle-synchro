import { createFileRoute } from "@tanstack/react-router";
import { PageBlocks } from "#/features/site-blocks/page-blocks";
import { getPageBlocks } from "#/features/site-blocks/page-blocks.service";
import { usePageDraft } from "#/features/site-blocks/preview";
import { defaultBlocks } from "#/lib/page-blocks";
import { SEO_SEED, withSeo } from "#/lib/page-seo";

const SITE_URL = "https://seattlesynchro.com";
const HOME_URL = `${SITE_URL}`;
const OG_IMAGE = `${SITE_URL}${SEO_SEED["/"].image}`;
const TITLE = SEO_SEED["/"].title;
const DESCRIPTION = SEO_SEED["/"].description;
const KEYWORDS =
  "artistic swimming, synchronized swimming, Seattle, Bellevue, Pacific Northwest, Washington, swim team, competitive swimming, kids swimming, summer camp, water sports";

const ORGANIZATION_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: "Seattle Synchro",
  alternateName: "Seattle Synchronized Swim Team",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: OG_IMAGE,
  description: DESCRIPTION,
  sport: "Artistic Swimming",
  foundingDate: "2001",
  address: {
    "@type": "PostalAddress",
    addressRegion: "WA",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.instagram.com/seattle_synchro/",
    "https://www.facebook.com/profile.php?id=100034431865593",
    "https://www.seattlesynchrosst.com/",
  ],
});

export const Route = createFileRoute("/_public/")({
  head: ({ match }) => withSeo(match, "/", {
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { name: "keywords", content: KEYWORDS },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: HOME_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:site_name", content: "Seattle Synchro" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: HOME_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: ORGANIZATION_JSONLD,
      },
    ],
  }),
  // Secciones editadas en Admin › Pages (null = el diseño original).
  loader: () => getPageBlocks("/"),
  component: Home,
});

function Home() {
  const saved = Route.useLoaderData() ?? defaultBlocks("/");
  return <PageBlocks blocks={usePageDraft("/", saved)} />;
}
