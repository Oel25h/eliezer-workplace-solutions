import { createFileRoute } from "@tanstack/react-router";
import {
  ArticleBody,
  ArticleCTA,
  ArticleHero,
  ArticleShell,
  BulletList,
  H2,
  P,
  RelatedSection,
} from "@/components/ArticleLayout";

const TITLE = "What is Computer-aided Facility Management (CAFM)? — Eliezer Insights";
const DESC =
  "CAFM blends business administration, behavioural science, architecture, and engineering to improve organisational performance. Here's what it does and how to implement it.";

export const Route = createFileRoute("/insights/what-is-cafm")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/insights/what-is-cafm" },
      { property: "article:section", content: "Technology" },
      { property: "article:published_time", content: "2026-03-18" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/insights/what-is-cafm" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "What is Computer-aided Facility Management (CAFM)?",
          description: DESC,
          datePublished: "2026-03-18",
          articleSection: "Technology",
          author: { "@type": "Organization", name: "Eliezer Workplace Management" },
          publisher: { "@type": "Organization", name: "Eliezer Workplace Management" },
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ArticleShell>
      <ArticleHero
        category="Technology"
        title="What is Computer-aided Facility Management (CAFM)?"
        date="March 18, 2026"
      />
      <ArticleBody>
        <H2>What is CAFM?</H2>
        <P>
          CAFM stands for Computer-aided Facility Management. The technology is most often discussed around
          "facilities management software," "facilities management systems," and "FM." While it shares
          functions with CMMS, EAM, or IWMS, it has evolved into its own niche of specialism. The main
          concern of computer-assisted facilities management is the facility itself.
        </P>

        <H2>What does CAFM do for businesses?</H2>
        <P>
          CAFM technology blends business administration, behavioural science, architecture, and engineering
          concepts to improve your organisation's performance. Key functions include:
        </P>
        <BulletList
          items={[
            {
              term: "Maintenance Management",
              desc: "Routine maintenance keeps assets working at peak performance.",
            },
            {
              term: "Information and Communication Technology",
              desc: "Uses CAD features and graphics with alphanumeric data processing.",
            },
            {
              term: "Physical Building Administration",
              desc: "Linked to HVAC equipment, lighting, and other building infrastructure for remote management.",
            },
            {
              term: "Floor Plans and Space Management",
              desc: "An organized database for storing facility information like energy consumption and construction data.",
            },
            {
              term: "Administrative Support",
              desc: "Helps office personnel work more efficiently with package and material monitoring.",
            },
            {
              term: "Lifecycle Management",
              desc: "Ensures assets are managed properly and cost-effectively throughout the asset lifecycle.",
            },
            {
              term: "Leasing and Real Estate Management",
              desc: "Maximizes commercial real estate's business potential.",
            },
          ]}
        />

        <H2>Implementation Considerations</H2>
        <P>
          When deploying CAFM, businesses must define goals, ensure data accuracy, and consider training
          employees. It is critical to ask about deployment timelines, integration with other systems (like
          email or CAD), and data upload capabilities.
        </P>
      </ArticleBody>

      <RelatedSection
        items={[
          {
            title: "Top Facility Management Software",
            href: "/insights/top-facility-management-software",
            category: "Technology",
            date: "March 2, 2026",
          },
          {
            title: "We Don't Just Fix Issues, We Prevent Them",
            href: "/insights",
            category: "Company News",
            date: "January 12, 2026",
          },
          {
            title: "Sustainable Facilities Management: A Guide to Green Practices",
            href: "/insights",
            category: "Sustainability",
            date: "November 16, 2023",
          },
        ]}
      />
      <ArticleCTA />
    </ArticleShell>
  );
}
