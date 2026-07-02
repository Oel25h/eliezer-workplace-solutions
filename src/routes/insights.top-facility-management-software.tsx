import { createFileRoute } from "@tanstack/react-router";
import {
  ArticleBody,
  ArticleCTA,
  ArticleHero,
  ArticleShell,
  BulletList,
  CheckList,
  H2,
  P,
  RelatedSection,
  SimpleGrid,
} from "@/components/ArticleLayout";

const TITLE = "Top Facility Management Software — Eliezer Insights";
const DESC =
  "Facility management software connects the physical workplace with the people who do the work. We break down the four main types and the top solutions available.";

export const Route = createFileRoute("/insights/top-facility-management-software")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/insights/top-facility-management-software" },
      { property: "article:section", content: "Technology" },
      { property: "article:published_time", content: "2026-03-02" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/insights/top-facility-management-software" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Top Facility Management Software",
          description: DESC,
          datePublished: "2026-03-02",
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
        title="Top Facility Management Software"
        date="March 2, 2026"
      />
      <ArticleBody>
        <H2>What is Facility Management Software?</H2>
        <P>
          Facility management software was created to better connect the physical workplace with the people
          who do the work. Its functionality encompasses a range of activities, from asset management to
          equipment maintenance to work order processing.
        </P>

        <H2>The Four Most Popular Types of Facility Management Software</H2>
        <BulletList
          items={[
            {
              term: "Computer-Aided Facility Management (CAFM)",
              desc: "Provides administrative capabilities such as monitoring, managing, preparing, and reporting on physical spaces.",
            },
            {
              term: "Computerised Maintenance Management Software (CMMS)",
              desc: "A more in-depth look at maintenance planning and execution, geared toward preventive maintenance.",
            },
            {
              term: "Enterprise Asset Management Software (EAMS)",
              desc: "Simplifies tracking a company's physical assets to increase operational efficiency and ROI.",
            },
            {
              term: "Integrated Workplace Management System (IWMS)",
              desc: "Helps organisations optimise workplace tools, such as real estate portfolio management.",
            },
          ]}
        />

        <H2>Top Software Solutions</H2>
        <P>
          The market for facility management software has matured rapidly. The following solutions are widely
          adopted across enterprise, mid-market and specialist operators:
        </P>
        <SimpleGrid
          items={[
            "Up-Keep",
            "Track Plan",
            "Office-Space Software",
            "Hippo CMMS",
            "Axonator FM",
            "Quick-FMS",
            "FM-Interact",
            "Facilitron",
            "Quick Base",
            "Infra-speak",
            "FMX",
          ]}
        />

        <H2>Benefits of Facility Management Software</H2>
        <CheckList
          items={[
            "Dashboard View of Managerial Duties",
            "Strategic Resource Planning",
            "Reduced Energy Costs",
            "Repair & Maintenance Management",
            "Parts & Supply Management",
            "Settlement/Payment Processing",
            "Asset Management",
          ]}
        />
      </ArticleBody>

      <RelatedSection
        items={[
          {
            title: "What is Computer-aided Facility Management (CAFM)?",
            href: "/insights/what-is-cafm",
            category: "Technology",
            date: "March 18, 2026",
          },
          {
            title: "Benefits of Facility Management in the Real Estate Industry",
            href: "/insights",
            category: "Company News",
            date: "November 17, 2023",
          },
          {
            title: "The Role of Facility Management in Achieving Building Performance Standards",
            href: "/insights",
            category: "Sustainability",
            date: "November 5, 2023",
          },
        ]}
      />
      <ArticleCTA />
    </ArticleShell>
  );
}
