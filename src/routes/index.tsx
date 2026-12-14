import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, HandHeart, MapPin, ShieldCheck, Sparkles } from "lucide-react";

import { DogCard, SectionHeading, SiteShell, StatTile } from "@/components/pawconnect";
import { dogs } from "@/lib/pawconnect-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PAWCONNECT — Every Paw Deserves a Better Day" },
      { name: "description", content: "Help street dogs with food, water, and rescue support through small, neighborly acts of care." },
      { property: "og:title", content: "PAWCONNECT — Every Paw Deserves a Better Day" },
      { property: "og:description", content: "Small acts. Happier paws. Join your neighbors in caring for street dogs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 sm:pt-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold tracking-wide text-forest">
            <Sparkles size={14} aria-hidden="true" /> A little care goes a long way
          </div>
          <h1 className="mt-7 text-[2.85rem] font-extrabold leading-[1.08] tracking-[-0.065em] text-forest sm:text-6xl lg:text-[4.35rem]">
            Every Paw Deserves a Better Day.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A bowl of food. A little fresh water. A neighbor who notices. PAWCONNECT makes it easy to show up for street dogs, one small act at a time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/report" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90">
              Report a dog <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/explore" className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition hover:border-primary/40 hover:bg-cream">
              Explore dogs <MapPin size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-9 flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="grid size-9 place-items-center rounded-full border-2 border-background bg-orange-soft text-xs font-extrabold text-foreground">J</span>
              <span className="grid size-9 place-items-center rounded-full border-2 border-background bg-cream text-xs font-extrabold text-forest">M</span>
              <span className="grid size-9 place-items-center rounded-full border-2 border-background bg-muted text-xs font-extrabold text-forest">R</span>
            </div>
            <p className="text-xs leading-5 text-muted-foreground"><span className="font-bold text-foreground">Neighbors helping neighbors</span><br />Every kind act adds up.</p>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative overflow-hidden rounded-[2rem] bg-cream shadow-md">
            <img
              src="/pawconnect-hero.jpg"
              alt="A neighbor setting down fresh water for a tan street dog resting in the shade"
              width={1792}
              height={1008}
              fetchPriority="high"
              className="h-[340px] w-full object-cover sm:h-[480px] lg:h-[550px]"
            />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-border/70 bg-card p-4 shadow-md sm:bottom-7 sm:left-auto sm:right-6 sm:max-w-[270px] sm:p-5">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cream text-forest"><Heart size={19} fill="currentColor" aria-hidden="true" /></span>
              <div>
                <p className="text-sm font-bold text-foreground">A fresh bowl. A softer day.</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">Small acts can make a real difference.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-6 pt-10 lg:px-8 lg:pb-10" aria-label="Community impact snapshot">
        <div className="rounded-[1.75rem] bg-cream px-6 py-7 sm:px-9 sm:py-8">
          <p className="mb-6 text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">Community snapshot · sample data</p>
          <div className="grid gap-7 sm:grid-cols-3 sm:gap-4">
            <StatTile value="1,280+" label="meals shared" detail="One bowl at a time" />
            <StatTile value="460+" label="water refills" detail="Fresh water, right on time" />
            <StatTile value="92" label="rescue check-ins" detail="Neighbors who noticed" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="A little help, close to home" title="Dogs who could use a hand" description="A few recent neighbor reports, ready for a little care. Browse the list and choose a small act that feels right for you." />
          <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:gap-3">See all dogs <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dogs.slice(0, 3).map((dog) => <DogCard key={dog.id} dog={dog} />)}
        </div>
      </section>

      <section className="bg-cream/65 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Good things start small" title="How PAWCONNECT works" description="No big plans needed. Just a simple way to notice, share, and help." align="center" />
          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              { number: "01", icon: MapPin, title: "Spot a dog", text: "See a dog who needs support? Share a photo and a clear area so neighbors can find them." },
              { number: "02", icon: Heart, title: "Choose a small act", text: "Bring food, refill water, or help connect an injured dog with rescue support." },
              { number: "03", icon: ShieldCheck, title: "Show up together", text: "Mark a task as done and make it easier for the next neighbor to help." },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.number} className="relative border-t border-border pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[0.16em] text-forest">STEP {step.number}</span>
                    <span className="grid size-11 place-items-center rounded-2xl bg-card text-forest shadow-sm"><Icon size={20} aria-hidden="true" /></span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 rounded-[2rem] bg-forest p-7 text-primary-foreground sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary-foreground/70">A neighbor story · sample</p>
            <blockquote className="mt-5 text-2xl font-semibold leading-relaxed tracking-[-0.03em] sm:text-3xl">
              “I was already walking past the park. Bringing Pip a bowl of water took two minutes—and made the whole walk feel different.”
            </blockquote>
            <p className="mt-6 text-sm font-bold text-primary-foreground/80">A small act from the community</p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 lg:min-w-[220px] lg:flex-col lg:items-start lg:border-0 lg:bg-transparent lg:p-0">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-orange-soft text-foreground"><HandHeart size={23} aria-hidden="true" /></span>
            <div><p className="text-lg font-bold">Small Acts.</p><p className="text-sm text-primary-foreground/75">Happier Paws.</p></div>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-border p-6 sm:px-8">
          <div>
            <p className="text-lg font-bold text-foreground">Have a little time to give?</p>
            <p className="mt-1 text-sm text-muted-foreground">There’s a dog nearby who could use a kind neighbor.</p>
          </div>
          <Link to="/tasks" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">Find a task <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </SiteShell>
  );
}
