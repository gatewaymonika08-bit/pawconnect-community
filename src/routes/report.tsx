import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, ImagePlus, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";

import { SectionHeading, SiteShell } from "@/components/pawconnect";
import { assistanceLabels, type AssistanceType } from "@/lib/pawconnect-data";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Report a dog | PAWCONNECT" },
      { name: "description", content: "Share a dog photo, area, and the kind of help a street dog needs." },
      { property: "og:title", content: "Report a dog | PAWCONNECT" },
      { property: "og:description", content: "Help neighbors notice a dog who could use care." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportDog,
});

function ReportDog() {
  const [submitted, setSubmitted] = useState(false);
  const [photoName, setPhotoName] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteShell>
      <section className="bg-cream/70">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading eyebrow="Help your neighbors notice" title="Report a dog" description="A clear photo and a helpful area are enough to get a little care moving." />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)] lg:gap-16 lg:px-8 lg:py-14">
        <div className="rounded-[1.75rem] border border-border bg-card p-5 shadow-sm sm:p-8">
          {submitted ? (
            <div role="status" className="py-8 text-center sm:py-12">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary/10 text-forest"><Check size={30} aria-hidden="true" /></span>
              <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground">Thanks for looking out for them.</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">Your report is ready. This frontend demo doesn’t save or share reports, but your care still counts.</p>
              <button type="button" onClick={() => { setSubmitted(false); setPhotoName(""); }} className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">Report another dog <ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="dog-photo" className="mb-2 block text-sm font-bold text-foreground">Dog photo <span className="text-destructive">*</span></label>
                <label htmlFor="dog-photo" className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 px-5 py-6 text-center transition hover:border-primary/50 hover:bg-cream/50">
                  <span className="grid size-11 place-items-center rounded-xl bg-card text-forest shadow-xs"><ImagePlus size={21} aria-hidden="true" /></span>
                  <span className="mt-3 text-sm font-bold text-foreground">Choose a photo</span>
                  <span className="mt-1 text-xs text-muted-foreground">JPG, PNG, or another image format</span>
                  {photoName && <span className="mt-2 max-w-full truncate text-xs font-semibold text-forest">{photoName}</span>}
                </label>
                <input id="dog-photo" type="file" accept="image/*" required className="sr-only" onChange={(event) => setPhotoName(event.currentTarget.files?.[0]?.name ?? "")} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="dog-name" className="mb-2 block text-sm font-bold text-foreground">Dog’s name <span className="font-normal text-muted-foreground">(optional)</span></label>
                  <input id="dog-name" name="name" placeholder="If you know it" className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/15" />
                </div>
                <div>
                  <label htmlFor="assistance" className="mb-2 block text-sm font-bold text-foreground">What help is needed? <span className="text-destructive">*</span></label>
                  <select id="assistance" name="assistance" required defaultValue="food" className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-hidden focus:border-primary focus:ring-3 focus:ring-primary/15">
                    {(Object.keys(assistanceLabels) as AssistanceType[]).map((type) => <option key={type} value={type}>{assistanceLabels[type]}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="area" className="mb-2 block text-sm font-bold text-foreground">Address or area <span className="text-destructive">*</span></label>
                <div className="relative">
                  <MapPin size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  <input id="area" name="area" required placeholder="Street, corner, or nearby landmark" className="h-12 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm outline-hidden transition placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/15" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Type the area manually. We don’t use GPS or live maps.</p>
              </div>

              <div>
                <label htmlFor="description" className="mb-2 block text-sm font-bold text-foreground">A little more detail <span className="text-destructive">*</span></label>
                <textarea id="description" name="description" required rows={4} placeholder="What should a neighbor know before they go?" className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm leading-6 outline-hidden transition placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/15" />
              </div>

              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 sm:w-auto">Share this report <ArrowRight size={17} aria-hidden="true" /></button>
              <p className="text-xs leading-5 text-muted-foreground">Demo only: this report is not sent to anyone or stored after you leave.</p>
            </form>
          )}
        </div>

        <aside className="space-y-5 lg:pt-2">
          <div className="rounded-[1.75rem] bg-forest p-6 text-primary-foreground sm:p-7">
            <span className="grid size-11 place-items-center rounded-2xl bg-primary-foreground/15"><MapPin size={20} aria-hidden="true" /></span>
            <h2 className="mt-5 text-xl font-bold">A helpful report is simple.</h2>
            <p className="mt-3 text-sm leading-6 text-primary-foreground/80">Add a recognizable photo, name a nearby landmark, and let neighbors know what kind of help feels most useful.</p>
          </div>
          <div className="rounded-[1.5rem] border border-border bg-card p-6">
            <p className="text-sm font-bold text-foreground">A quick safety note</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Keep a comfortable distance and don’t approach a dog who seems frightened or hurt. Rescue support may be the kindest first step.</p>
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}