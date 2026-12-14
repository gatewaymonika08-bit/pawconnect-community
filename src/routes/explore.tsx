import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { DogCard, SectionHeading, SiteShell } from "@/components/pawconnect";
import { dogs, filterDogs, type AssistanceType, type DogFilter } from "@/lib/pawconnect-data";

const exploreSearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
});

const filters: { label: string; value: DogFilter }[] = [
  { label: "All dogs", value: "all" },
  { label: "Food", value: "food" },
  { label: "Water", value: "water" },
  { label: "Injured", value: "injured" },
  { label: "Rescue", value: "rescue" },
];

export const Route = createFileRoute("/explore")({
  validateSearch: exploreSearchSchema,
  head: () => ({
    meta: [
      { title: "Explore dogs | PAWCONNECT" },
      { name: "description", content: "Browse sample street-dog reports and find a simple way to help nearby." },
      { property: "og:title", content: "Explore dogs | PAWCONNECT" },
      { property: "og:description", content: "Find dogs who could use food, water, or rescue support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExploreDogs,
});

function ExploreDogs() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = filters.find((filter) => filter.value === search.category)?.value ?? "all";
  const [searchValue, setSearchValue] = useState(search.q ?? "");
  const visibleDogs = filterDogs(dogs, selected, search.q ?? "");

  const selectFilter = (value: DogFilter) => {
    const category: string | undefined = value === "all" ? undefined : value satisfies AssistanceType;
    void navigate({ search: (previous) => ({ ...previous, category }) });
  };

  const updateQuery = (value: string) => {
    setSearchValue(value);
    void navigate({ search: (previous) => ({ ...previous, q: value || undefined }) });
  };

  return (
    <SiteShell>
      <section className="bg-cream/70">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading eyebrow="Find your small act" title="Dogs who need a neighbor" description="Browse recent sample reports, search an area, and choose a simple way to help." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <div className="flex flex-col gap-6">
          <label className="relative block max-w-xl">
            <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search by location"
              placeholder="Search a street or area"
              value={searchValue}
              onChange={(event) => updateQuery(event.currentTarget.value)}
              className="h-14 w-full rounded-2xl border border-border bg-card pl-12 pr-4 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/15"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by assistance needed">
            {filters.map((filter) => {
              const active = selected === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(filter.value)}
                  className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${active ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-card text-muted-foreground hover:bg-cream hover:text-foreground"}`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground"><span className="font-bold text-foreground">{visibleDogs.length}</span> sample {visibleDogs.length === 1 ? "dog" : "dogs"} to explore</p>
          <p className="hidden text-xs text-muted-foreground sm:block">Demo listings · no live location data</p>
        </div>

        {visibleDogs.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDogs.map((dog) => <DogCard key={dog.id} dog={dog} />)}
          </div>
        ) : (
          <div className="mt-5 rounded-[1.75rem] border border-dashed border-border bg-muted/50 px-6 py-14 text-center">
            <p className="text-lg font-bold text-foreground">No dogs found in that search</p>
            <p className="mt-2 text-sm text-muted-foreground">Try another street or choose a different kind of support.</p>
            <button type="button" onClick={() => { setSearchValue(""); void navigate({ search: {} }); }} className="mt-5 text-sm font-bold text-forest underline underline-offset-4">Clear search</button>
          </div>
        )}
      </section>
    </SiteShell>
  );
}