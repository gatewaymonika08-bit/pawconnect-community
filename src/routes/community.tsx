import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Heart, HandHeart, PawPrint, ShieldCheck, Sparkles } from "lucide-react";

import { SectionHeading, SiteShell, StatTile } from "@/components/pawconnect";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community & profile | PAWCONNECT" },
      { name: "description", content: "See the community’s sample impact, volunteer stories, badges, and a demo contribution profile." },
      { property: "og:title", content: "Community & profile | PAWCONNECT" },
      { property: "og:description", content: "Small acts add up when neighbors care together." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Community,
});

function Community() {
  return (
    <SiteShell>
      <section className="bg-cream/70">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading eyebrow="Better, together" title="A community with a soft spot" description="Every meal shared and every check-in is a reminder that care can start right where we are." />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Community impact · sample data" title="Little acts, adding up" description="An illustrative snapshot of neighbors showing up for street dogs." />
          <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-forest">Find a dog to help <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="mt-9 grid gap-7 rounded-[1.75rem] bg-cream px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <StatTile value="1,280+" label="meals shared" />
          <StatTile value="460+" label="water refills" />
          <StatTile value="92" label="rescue check-ins" />
          <StatTile value="180+" label="kind neighbors" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-24">
        <div>
          <SectionHeading eyebrow="Volunteer stories · samples" title="Kindness looks different for everyone" description="A few small moments that can make a dog’s day—and a neighbor’s, too." />
          <div className="mt-8 space-y-4">
            <article className="rounded-[1.5rem] border border-border bg-card p-6 shadow-sm sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-orange-soft/40 text-foreground"><DropletIcon /></span>
                <div><p className="text-xs font-extrabold uppercase tracking-[0.15em] text-forest">The park regular</p><h3 className="mt-2 text-lg font-bold text-foreground">A two-minute water stop</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">A neighbor added a refill to their regular walk, and now the shaded park bowl stays topped up through warm afternoons.</p></div>
              </div>
            </article>
            <article className="rounded-[1.5rem] border border-border bg-card p-6 shadow-sm sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-cream text-forest"><Heart size={20} aria-hidden="true" /></span>
                <div><p className="text-xs font-extrabold uppercase tracking-[0.15em] text-forest">A meal shared</p><h3 className="mt-2 text-lg font-bold text-foreground">One kind hello at a time</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">A few nearby helpers took turns bringing food to a gentle street dog. Their small routine made the corner feel a little more cared for.</p></div>
              </div>
            </article>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-[1.75rem] bg-forest p-6 text-primary-foreground sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary-foreground/70">Your demo profile</p><h2 className="mt-3 text-2xl font-bold">A kind neighbor</h2><p className="mt-2 text-sm text-primary-foreground/75">Every contribution starts somewhere.</p></div>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-foreground/15"><PawPrint size={23} aria-hidden="true" /></span>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-primary-foreground/10 p-4"><p className="text-2xl font-extrabold">6</p><p className="mt-1 text-xs text-primary-foreground/75">small acts</p></div>
              <div className="rounded-2xl bg-primary-foreground/10 p-4"><p className="text-2xl font-extrabold">3</p><p className="mt-1 text-xs text-primary-foreground/75">dogs supported</p></div>
            </div>
            <p className="mt-5 text-xs leading-5 text-primary-foreground/60">Illustrative profile only · no sign-in or contribution history is saved.</p>
          </div>

          <div className="rounded-[1.5rem] border border-border bg-card p-6">
            <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-bold text-foreground">Little badges of care</h3><Sparkles size={18} className="text-forest" aria-hidden="true" /></div>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-2 text-xs font-bold text-forest"><Award size={15} aria-hidden="true" /> First meal</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-soft/30 px-3 py-2 text-xs font-bold text-foreground"><HandHeart size={15} aria-hidden="true" /> Kind neighbor</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs font-bold text-foreground"><ShieldCheck size={15} aria-hidden="true" /> Rescue friend</span>
            </div>
            <div className="mt-6 border-t border-border pt-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-muted-foreground">Contribution history · sample</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center justify-between gap-4"><span className="font-semibold text-foreground">Shared a meal with Milo</span><span className="text-xs text-muted-foreground">Today</span></li>
                <li className="flex items-center justify-between gap-4"><span className="font-semibold text-foreground">Refilled a park bowl</span><span className="text-xs text-muted-foreground">Yesterday</span></li>
                <li className="flex items-center justify-between gap-4"><span className="font-semibold text-foreground">Checked in on Nala</span><span className="text-xs text-muted-foreground">Last week</span></li>
              </ul>
            </div>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}

function DropletIcon() {
  return <span aria-hidden="true" className="text-lg">💧</span>;
}