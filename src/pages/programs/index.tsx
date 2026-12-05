import {
  HubCatalog,
  HubFilters,
  HubPage,
  HubPageHeading,
  HubPageMeta,
} from "../../components/hub/page-ui";
import { HubProgramCard } from "../../components/hub/home-cards";
import { newPrograms, programCategories } from "../../data/data";
import { useCatalog } from "../../hooks/use-catalog";
import { useTranslation } from "../../i18n/use-translation";
import { breadcrumbSchema } from "../../utils/seo";
export default function ProgramsPage() {
  const { t, locale } = useTranslation();
  const catalog = useCatalog(newPrograms, programCategories);
  return (
    <>
      <HubPageMeta
        title={t.programsPage.metaTitle}
        description={t.programsPage.metaDescription}
        path="/programs"
        jsonLd={[
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.nav.programs, path: "/programs" },
          ]),
        ]}
      />
      <HubPage>
        <HubPageHeading
          label={t.programsPage.eyebrow}
          title={t.programsPage.title}
          people={[
            "/athlete.png",
            "/business-person.png",
            "/hiking-person.png",
          ]}
        >
          {t.programsPage.description}
        </HubPageHeading>
        <HubCatalog
          label={t.nav.programs}
          count={catalog.count}
          resultsLabel={t.ui.results}
          empty={t.programsPage.empty}
          hasMore={catalog.hasMore}
          moreLabel={t.programsPage.discoverMore}
          onMore={catalog.showMore}
          gridClassName="grid gap-3 md:grid-cols-2"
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
            <HubProgramCard key={item.id} program={item} headingAs="h2" />
          ))}
        </HubCatalog>
      </HubPage>
    </>
  );
}
