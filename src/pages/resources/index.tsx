import {
  HubCatalog,
  HubFilters,
  HubPage,
  HubPageHeading,
  HubPageMeta,
} from "../../components/hub/page-ui";
import { HubResourceCard } from "../../components/hub/home-cards";
import { resources, categories } from "../../data/data";
import { useCatalog } from "../../hooks/use-catalog";
import { useTranslation } from "../../i18n/use-translation";
import { breadcrumbSchema } from "../../utils/seo";
export default function ResourcesPage() {
  const { t, locale } = useTranslation();
  const catalog = useCatalog(resources, categories);
  return (
    <>
      <HubPageMeta
        title={t.resourcesPage.metaTitle}
        description={t.resourcesPage.metaDescription}
        path="/resources"
        jsonLd={[
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.nav.resources, path: "/resources" },
          ]),
        ]}
      />
      <HubPage>
        <HubPageHeading
          label={t.resourcesPage.eyebrow}
          title={t.resourcesPage.title}
          people={[]}
        >
          {t.resourcesPage.description}
        </HubPageHeading>
        <HubCatalog
          label={t.nav.resources}
          count={catalog.count}
          resultsLabel={t.ui.results}
          empty={t.resourcesPage.empty}
          hasMore={catalog.hasMore}
          moreLabel={t.resourcesPage.discoverMore}
          onMore={catalog.showMore}
          gridClassName="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          filters={
            <HubFilters
              categories={categories}
              labels={t.resourcesPage.categories}
              active={catalog.active}
              onChange={catalog.change}
              label={t.ui.filters}
            />
          }
        >
          {catalog.items.map((item) => (
            <HubResourceCard
              key={item.id}
              resource={item}
              headingAs="h2"
              className="h-full"
            />
          ))}
        </HubCatalog>
      </HubPage>
    </>
  );
}
