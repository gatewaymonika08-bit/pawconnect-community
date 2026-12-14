import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Droplets, HeartPulse, LifeBuoy, MapPin, Utensils } from "lucide-react";
import { useState } from "react";

import { NeedBadge, SectionHeading, SiteShell, UrgencyBadge, usePawconnect } from "@/components/pawconnect";
import { dogs, type AssistanceType } from "@/lib/pawconnect-data";

export const Route = createFileRoute("/dogs/$dogId")({
  loader: ({ params }) => {
    const dog = dogs.find((item) => item.id === params.dogId);
    if (!dog) throw notFound();
    return { dog };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.dog.name ? `${loaderData.dog.name} needs a neighbor | PAWCONNECT` : "Dog details | PAWCONNECT";
    const description = loaderData?.dog.description ?? "See a street dog's support request and find a small way to help.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DogDetails,
});

const helpOptions: { assistance: AssistanceType; label: string; icon: typeof Utensils }[] = [
  { assistance: "food", label: "Provide food", icon: Utensils },
  { assistance: "water", label: "Provide water", icon: Droplets },
  { assistance: "rescue", label: "Help with rescue", icon: LifeBuoy },
];

function DogDetails() {
  const { dog } = Route.useLoaderData();
  const { helpWithDog } = usePawconnect();
  const [acceptedHelp, setAcceptedHelp] = useState<AssistanceType | null>(null);

  const chooseHelp = (assistance: AssistanceType) => {
    helpWithDog(dog.id, assistance);
    setAcceptedHelp(assistance);
  };

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-forest"><ArrowLeft size={16} aria-hidden="true" /> Back to explore</Link>
      </section>
      <section className="mx-auto grid max-w-7xl gap-9 px-5 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-cream shadow-sm">
          <img src={dog.photo} alt={`${dog.name}, a street dog in need of support`} width={1472} height={1104} fetchPriority="high" className="aspect-[4/3] size-full object-cover lg:aspect-[1/1]" />
        </div>
        <div className="flex flex-col justify-center py-1">
          <div className="flex flex-wrap items-center gap-2"><NeedBadge assistance={dog.assistance} /><UrgencyBadge urgency={dog.urgency} /></div>
          <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-forest">A neighbor’s report · sample</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.055em] text-foreground sm:text-5xl">Meet {dog.name}</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">{dog.description}</p>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-cream p-4">
            <MapPin size={18} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
            <div><p className="text-sm font-bold text-foreground">{dog.location}</p><p className="mt-1 text-xs text-muted-foreground">{dog.area} · {dog.reported}</p></div>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold text-foreground">How would you like to help?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Choose a small task. You can update its status in My Tasks.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {helpOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button key={option.assistance} type="button" onClick={() => chooseHelp(option.assistance)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-3 py-3 text-sm font-bold text-foreground transition hover:border-primary/40 hover:bg-cream">
                    <Icon size={17} className="shrink-0 text-forest" aria-hidden="true" /> {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {acceptedHelp && (
            <div role="status" className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm font-semibold text-forest">You’re helping {dog.name} with {acceptedHelp}. Thank you!</p>
              <Link to="/tasks" className="inline-flex items-center gap-1.5 text-sm font-bold text-forest">My tasks <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          )}

          <div className="mt-7 flex items-center gap-2 text-xs text-muted-foreground"><HeartPulse size={15} className="text-forest" aria-hidden="true" /> If the dog seems unsafe or seriously hurt, prioritize rescue support.</div>
        </div>
      </section>
      <section className="bg-cream/60 py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Kindness travels" title="A small act is a good place to start" description="Pick the support you can offer today. Every task in this demo stays local to your current session." />
        </div>
      </section>
    </SiteShell>
  );
}