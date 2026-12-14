import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Clock3, MapPin } from "lucide-react";
import { z } from "zod";

import { NeedBadge, SectionHeading, SiteShell, StatusBadge, usePawconnect } from "@/components/pawconnect";
import { type TaskStatus } from "@/lib/pawconnect-data";

const taskSearchSchema = z.object({ status: z.string().optional() });
const taskTabs: { label: string; value: TaskStatus }[] = [
  { label: "Available", value: "available" },
  { label: "Accepted", value: "accepted" },
  { label: "Completed", value: "completed" },
];

export const Route = createFileRoute("/tasks")({
  validateSearch: taskSearchSchema,
  head: () => ({
    meta: [
      { title: "My tasks | PAWCONNECT" },
      { name: "description", content: "Keep track of small acts for street dogs: available, accepted, and completed tasks." },
      { property: "og:title", content: "My tasks | PAWCONNECT" },
      { property: "og:description", content: "Choose a task and help a neighbor care for a street dog." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyTasks,
});

function MyTasks() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { tasks, updateStatus } = usePawconnect();
  const activeStatus = taskTabs.find((tab) => tab.value === search.status)?.value ?? "available";
  const visibleTasks = tasks.filter((task) => task.status === activeStatus);

  const counts = {
    available: tasks.filter((task) => task.status === "available").length,
    accepted: tasks.filter((task) => task.status === "accepted").length,
    completed: tasks.filter((task) => task.status === "completed").length,
  };

  return (
    <SiteShell>
      <section className="bg-cream/70">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading eyebrow="Your little acts" title="My tasks" description="Pick up a kind task, keep track of what you’ve accepted, and celebrate the ones you’ve finished." />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {taskTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={activeStatus === tab.value}
              onClick={() => void navigate({ search: (previous) => ({ ...previous, status: tab.value }) })}
              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${activeStatus === tab.value ? "border-primary bg-cream shadow-sm" : "border-border bg-card hover:bg-muted/60"}`}
            >
              <span className="text-sm font-bold text-foreground">{tab.label}</span>
              <span className={`grid size-8 place-items-center rounded-full text-xs font-extrabold ${activeStatus === tab.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{counts[tab.value]}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground">{taskTabs.find((tab) => tab.value === activeStatus)?.label} tasks</h2>
          <p className="text-xs text-muted-foreground">Demo tasks · session only</p>
        </div>

        {visibleTasks.length > 0 ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {visibleTasks.map((task) => (
              <article key={task.id} className="grid overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-sm sm:grid-cols-[190px_minmax(0,1fr)]">
                <img src={task.photo} alt={`${task.dogName}, the dog this task is for`} width={1472} height={1104} loading="lazy" className="aspect-[4/3] size-full object-cover sm:aspect-auto sm:min-h-[210px]" />
                <div className="flex min-w-0 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3"><StatusBadge status={task.status} /><NeedBadge assistance={task.assistance} /></div>
                  <h3 className="mt-4 text-xl font-bold text-foreground">Help {task.dogName}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={15} className="shrink-0 text-forest" aria-hidden="true" /><span className="truncate">{task.location}</span></p>
                  <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground"><Clock3 size={14} aria-hidden="true" /> {task.dueLabel}</p>
                  <div className="mt-auto pt-5">
                    {task.status === "available" && <button type="button" onClick={() => updateStatus(task.id, "accepted")} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90">Accept task <ArrowRight size={15} aria-hidden="true" /></button>}
                    {task.status === "accepted" && <button type="button" onClick={() => updateStatus(task.id, "completed")} className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2.5 text-sm font-bold text-forest transition hover:bg-primary/10"><Check size={15} aria-hidden="true" /> Mark as complete</button>}
                    {task.status === "completed" && <p className="inline-flex items-center gap-2 text-sm font-bold text-forest"><Check size={16} aria-hidden="true" /> Thanks for showing up</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-[1.75rem] border border-dashed border-border bg-muted/50 px-6 py-14 text-center">
            <p className="text-lg font-bold text-foreground">Nothing here just yet</p>
            <p className="mt-2 text-sm text-muted-foreground">A small task can be a lovely place to start.</p>
          </div>
        )}
      </section>
    </SiteShell>
  );
}