import {
  HubCatalog,
  HubFilters,
  HubPage,
  HubPageHeading,
  HubPageMeta,
} from "../../components/hub/page-ui";
import { HubTrainerCard } from "../../components/hub/home-cards";
import { newTrainers, programCategories } from "../../data/data";
import { useCatalog } from "../../hooks/use-catalog";
import { useTranslation } from "../../i18n/use-translation";
import { breadcrumbSchema } from "../../utils/seo";
export default function TrainersPage() {
  const { t, locale } = useTranslation();
  const catalog = useCatalog(newTrainers, programCategories);
  return (
    <>
      <HubPageMeta
        title={t.trainersPage.metaTitle}
        description={t.trainersPage.metaDescription}
        path="/trainers"
        jsonLd={[
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.nav.trainers, path: "/trainers" },
          ]),
        ]}
      />
      <HubPage>
        <HubPageHeading
          label={t.trainersPage.eyebrow}
          title={t.trainersPage.title}
          people={[
            "/trainers/christopher.png",
            "/trainers/john.png",
            "/trainers/david.png",
          ]}
        >
          {t.trainersPage.description}
        </HubPageHeading>
        <HubCatalog
          label={t.nav.trainers}
          count={catalog.count}
          resultsLabel={t.ui.results}
          empty={t.trainersPage.empty}
          hasMore={catalog.hasMore}
          moreLabel={t.trainersPage.discoverMore}
          onMore={catalog.showMore}
          gridClassName="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4"
          filters={
            <HubFilters
              categories={programCategories}
              labels={t.programsPage.categories}
              active={catalog.active}
              onChange={catalog.change}
              label={t.ui.filters}
            />
          }
        >
          {catalog.items.map((item) => (
            <HubTrainerCard key={item.id} trainer={item} headingAs="h2" />
          ))}
        </HubCatalog>
      </HubPage>
    </>
  );
}
