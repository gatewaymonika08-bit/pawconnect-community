import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Droplets,
  HeartPulse,
  LifeBuoy,
  MapPin,
  Menu,
  PawPrint,
  Utensils,
  X,
} from "lucide-react";

import {
  assistanceLabels,
  dogs,
  initialTasks,
  updateTaskStatus,
  type AssistanceType,
  type Dog,
  type Task,
  type TaskStatus,
} from "@/lib/pawconnect-data";

interface PawconnectState {
  tasks: Task[];
  helpWithDog: (dogId: string, assistance: AssistanceType) => void;
  updateStatus: (taskId: string, status: TaskStatus) => void;
}

const PawconnectContext = createContext<PawconnectState | null>(null);

export function PawconnectProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const helpWithDog = (dogId: string, assistance: AssistanceType) => {
    setTasks((currentTasks) => {
      const existing = currentTasks.find(
        (task) => task.dogId === dogId && task.assistance === assistance,
      );
      if (existing) return updateTaskStatus(currentTasks, existing.id, "accepted");

      const dog = dogs.find((item) => item.id === dogId);
      if (!dog) return currentTasks;

      const newTask: Task = {
        id: `task-${dog.id}-${assistance}`,
        dogId: dog.id,
        dogName: dog.name,
        location: dog.location,
        assistance,
        status: "accepted",
        dueLabel: "Today",
        photo: dog.photo,
      };
      return [...currentTasks, newTask];
    });
  };

  const updateStatus = (taskId: string, status: TaskStatus) => {
    setTasks((currentTasks) => updateTaskStatus(currentTasks, taskId, status));
  };

  return (
    <PawconnectContext.Provider value={{ tasks, helpWithDog, updateStatus }}>
      {children}
    </PawconnectContext.Provider>
  );
}

export function usePawconnect() {
  const context = useContext(PawconnectContext);
  if (!context) throw new Error("usePawconnect must be used inside PawconnectProvider");
  return context;
}

const navigation = [
  { label: "Explore dogs", to: "/explore" },
  { label: "Report a dog", to: "/report" },
  { label: "My tasks", to: "/tasks" },
  { label: "Community", to: "/community" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="PAWCONNECT home">
          <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <PawPrint size={21} strokeWidth={2.25} aria-hidden="true" />
          </span>
          <span className="text-[15px] font-extrabold tracking-[0.13em] text-forest sm:text-base">
            PAWCONNECT
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = pathname === item.to || (item.to === "/explore" && pathname.startsWith("/dogs/"));
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-semibold transition-colors ${active ? "text-forest" : "text-muted-foreground hover:text-foreground"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/report"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 md:inline-flex"
        >
          Help a dog <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="border-t border-border bg-background px-5 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${pathname === item.to ? "bg-cream text-forest" : "text-foreground hover:bg-muted"}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-forest text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr] md:items-end lg:px-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 font-extrabold tracking-[0.13em]">
            <PawPrint size={22} aria-hidden="true" /> PAWCONNECT
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-primary-foreground/75">
            Small acts. Happier paws. A little care goes a long way when neighbors show up together.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold md:justify-end">
          <Link to="/explore" className="text-primary-foreground/85 transition hover:text-primary-foreground">Explore dogs</Link>
          <Link to="/report" className="text-primary-foreground/85 transition hover:text-primary-foreground">Report a dog</Link>
          <Link to="/tasks" className="text-primary-foreground/85 transition hover:text-primary-foreground">My tasks</Link>
          <Link to="/community" className="text-primary-foreground/85 transition hover:text-primary-foreground">Community</Link>
        </div>
        <p className="border-t border-primary-foreground/15 pt-5 text-xs text-primary-foreground/65 md:col-span-2">
          PAWCONNECT is a community demo. Reports and task updates stay in this browser session.
        </p>
      </div>
    </footer>
  );
}

const needIcons = {
  food: Utensils,
  water: Droplets,
  injured: HeartPulse,
  rescue: LifeBuoy,
};

export function NeedBadge({ assistance }: { assistance: AssistanceType }) {
  const Icon = needIcons[assistance];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-forest">
      <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
      {assistanceLabels[assistance]}
    </span>
  );
}

export function UrgencyBadge({ urgency }: { urgency: Dog["urgency"] }) {
  const urgent = urgency === "Urgent";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${urgent ? "bg-destructive/10 text-destructive" : urgency === "Today" ? "bg-orange-soft/35 text-foreground" : "bg-muted text-muted-foreground"}`}>
      <Clock3 size={13} aria-hidden="true" /> {urgency}
    </span>
  );
}

export function DogCard({ dog }: { dog: Dog }) {
  return (
    <Link
      to="/dogs/$dogId"
      params={{ dogId: dog.id }}
      className="group overflow-hidden rounded-[1.6rem] border border-border/75 bg-card shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={dog.photo}
          alt={`${dog.name}, a street dog who needs ${assistanceLabels[dog.assistance].toLowerCase()} support`}
          width={1472}
          height={1104}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4"><UrgencyBadge urgency={dog.urgency} /></span>
        <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-card text-forest shadow-sm transition group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowRight size={17} aria-hidden="true" />
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-foreground">{dog.name}</h3>
          <NeedBadge assistance={dog.assistance} />
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={15} className="shrink-0 text-forest" aria-hidden="true" />
          <span className="truncate">{dog.location}</span>
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{dog.description}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-forest">
          View details <ChevronRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  const labels: Record<TaskStatus, string> = {
    available: "Available",
    accepted: "Accepted",
    completed: "Completed",
  };
  const className = status === "completed"
    ? "bg-primary/10 text-forest"
    : status === "accepted"
      ? "bg-orange-soft/35 text-foreground"
      : "bg-muted text-muted-foreground";
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${className}`}>{status === "completed" && <Check size={13} aria-hidden="true" />}{labels[status]}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-forest">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-muted-foreground">{description}</p>}
    </div>
  );
}

export function StatTile({ value, label, detail }: { value: string; label: string; detail?: string }) {
  return (
    <div className="min-w-0 border-l-2 border-orange-soft pl-4">
      <p className="text-3xl font-extrabold tracking-[-0.04em] text-forest">{value}</p>
      <p className="mt-1 text-sm font-bold text-foreground">{label}</p>
      {detail && <p className="mt-1 text-xs text-muted-foreground">{detail}</p>}
    </div>
  );
}

export function IntroLink({ to, children }: { to: "/explore" | "/report" | "/tasks" | "/community"; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:gap-3">
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}