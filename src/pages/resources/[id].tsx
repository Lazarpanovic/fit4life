import { GetStaticPaths, GetStaticProps } from "next";
import { resources, ResourceCategoryKey } from "../../data/data";
import { HubPage, HubPageMeta } from "../../components/hub/page-ui";
import { HubDetailHero, HubReading } from "../../components/hub/detail-hero";
import { HubSectionHeading } from "../../components/hub/hub-ui";
import { HubResourceCard } from "../../components/hub/home-cards";
import { useTranslation } from "../../i18n/use-translation";
import { articleSchema, breadcrumbSchema } from "../../utils/seo";
export default function ResourceDetailsPage({
  resourceId,
}: {
  resourceId: number;
}) {
  const { t, locale } = useTranslation();
  const resource = resources.find((item) => item.id === resourceId)!;
  const copy = t.resourcesPage.resources[resource.key];
  const path = `/resources/${resource.id}`;
  return (
    <>
      <HubPageMeta
        title={`${copy.title} | Fit4Life Hub`}
        description={copy.description}
        path={path}
        image={resource.image}
        article
        jsonLd={[
          articleSchema({
            locale,
            path,
            title: copy.title,
            description: copy.description,
            image: resource.image,
          }),
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.nav.resources, path: "/resources" },
            { name: copy.title, path },
          ]),
        ]}
      />
      <HubPage>
        <HubDetailHero
          image={resource.image}
          title={copy.title}
          description={copy.description}
          tags={resource.categories.map(
            (category) =>
              t.resourcesPage.categories[category.key as ResourceCategoryKey],
          )}
          backHref="/resources"
          backLabel={t.resourcesPage.details.backToResources}
        />
        <div className="wrap">
          <HubReading sections={t.resourcesPage.content[resource.key]} />
          <section className="border-t border-ink/10 py-[clamp(72px,9vw,130px)]">
            <HubSectionHeading
              label={t.nav.resources}
              title={t.resourcesPage.details.relatedTitle}
              href="/resources"
              linkText={t.resourcesPage.details.backToResources}
            />
            <div className="grid gap-3 md:grid-cols-2" data-reveal data-stagger>
              {resources
                .filter((item) => item.id !== resource.id)
                .map((item) => (
                  <HubResourceCard
                    key={item.id}
                    resource={item}
                    className="h-full"
                  />
                ))}
            </div>
          </section>
        </div>
      </HubPage>
    </>
  );
}
export const getStaticPaths: GetStaticPaths = async ({ locales }) => ({
  paths: (locales || ["en"]).flatMap((locale) =>
    resources.map((resource) => ({
      params: { id: String(resource.id) },
      locale,
    })),
  ),
  fallback: false,
});
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const resource = resources.find((item) => item.id === Number(params?.id));
  return resource ? { props: { resourceId: resource.id } } : { notFound: true };
};
