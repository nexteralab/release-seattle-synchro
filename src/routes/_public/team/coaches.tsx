import { createFileRoute } from "@tanstack/react-router";
import { PageBlocks } from "#/features/site-blocks/page-blocks"
import { loadPageBlocks } from "#/features/site-blocks/designs"
import { usePageDraft } from "#/features/site-blocks/preview"
import { publicCoachesQueryOptions } from "#/features/team/coaches/hooks/use-coaches";
import { SEO_SEED, withSeo } from "#/lib/page-seo";

const PATH = "/team/coaches"
const SITE_URL = "https://seattlesynchro.com";
const PAGE_URL = `${SITE_URL}/team/coaches`;
const OG_IMAGE = `${SITE_URL}${SEO_SEED["/team/coaches"].image}`;
const TITLE = SEO_SEED["/team/coaches"].title;
const DESCRIPTION = SEO_SEED["/team/coaches"].description;
const KEYWORDS =
  "Seattle Synchro coaches, artistic swimming coaches, synchronized swimming instructors, swim coaches Seattle, swim team coaching staff, professional swim coaches";

const SCHEMA_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  image: OG_IMAGE,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "SportsOrganization",
    name: "Seattle Synchro",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    department: {
      "@type": "Organization",
      name: "Coaching Team",
      description:
        "Nationally and internationally experienced artistic swimming professionals.",
    },
  },
});

export const Route = createFileRoute("/_public/team/coaches")({
  // Secciones de Admin › Pages + los coaches (también para el JSON-LD de cada coach).
  loader: async ({ context: { queryClient } }) => {
    const [coaches, blocks] = await Promise.all([queryClient.ensureQueryData(publicCoachesQueryOptions), loadPageBlocks(PATH)]);
    return { coaches, blocks };
  },
  head: ({ loaderData, match }) => withSeo(match, "/team/coaches", {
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
    scripts: [
      { type: "application/ld+json", children: SCHEMA_JSONLD },
      ...(loaderData?.coaches.length
        ? [{
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": loaderData.coaches.map((c) => ({
                "@type": "Person",
                name: c.name,
                jobTitle: c.title || undefined,
                description: c.bio || undefined,
                image: c.image_url || undefined,
                knowsAbout: c.specialties.length ? c.specialties : undefined,
                hasCredential: c.certifications.length
                  ? c.certifications.map((name) => ({ "@type": "EducationalOccupationalCredential", name }))
                  : undefined,
                worksFor: { "@type": "SportsOrganization", name: "Seattle Synchro", url: SITE_URL },
              })),
            }),
          }]
        : []),
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <PageBlocks blocks={usePageDraft(PATH, Route.useLoaderData().blocks)} />
}
