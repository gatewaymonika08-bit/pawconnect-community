export type AssistanceType = "food" | "water" | "injured" | "rescue";
export type DogFilter = AssistanceType | "all";
export type TaskStatus = "available" | "accepted" | "completed";

export interface Dog {
  id: string;
  name: string;
  location: string;
  area: string;
  assistance: AssistanceType;
  urgency: "Urgent" | "Today" | "Soon";
  description: string;
  photo: string;
  reported: string;
}

export interface Task {
  id: string;
  dogId: string;
  dogName: string;
  location: string;
  assistance: AssistanceType;
  status: TaskStatus;
  dueLabel: string;
  photo: string;
}

export const dogs: Dog[] = [
  {
    id: "milo",
    name: "Milo",
    location: "Cedar Market Lane",
    area: "Old Town",
    assistance: "food",
    urgency: "Today",
    description: "Milo is a gentle regular near the market and could use a fresh meal today.",
    photo: "/dog-milo.jpg",
    reported: "Reported this morning",
  },
  {
    id: "pip",
    name: "Pip",
    location: "Oak Grove Park entrance",
    area: "Northside",
    assistance: "water",
    urgency: "Soon",
    description: "Pip has a favorite shady spot by the park. Their water bowl needs a refill.",
    photo: "/dog-pip.jpg",
    reported: "Reported 2 hours ago",
  },
  {
    id: "nala",
    name: "Nala",
    location: "Juniper Street bus stop",
    area: "West End",
    assistance: "injured",
    urgency: "Urgent",
    description: "Nala is resting near the bus stop and needs a kind check-in and rescue support.",
    photo: "/dog-nala.jpg",
    reported: "Reported 35 minutes ago",
  },
  {
    id: "bean",
    name: "Bean",
    location: "Willow Lane corner shop",
    area: "Riverside",
    assistance: "rescue",
    urgency: "Today",
    description: "Bean is a little unsure around traffic and could use help getting somewhere safe.",
    photo: "/pawconnect-hero.jpg",
    reported: "Reported yesterday",
  },
];

export const initialTasks: Task[] = [
  {
    id: "task-milo-food",
    dogId: "milo",
    dogName: "Milo",
    location: "Cedar Market Lane",
    assistance: "food",
    status: "accepted",
    dueLabel: "Today",
    photo: "/dog-milo.jpg",
  },
  {
    id: "task-bean-rescue",
    dogId: "bean",
    dogName: "Bean",
    location: "Willow Lane corner shop",
    assistance: "rescue",
    status: "available",
    dueLabel: "Today",
    photo: "/pawconnect-hero.jpg",
  },
  {
    id: "task-pip-water",
    dogId: "pip",
    dogName: "Pip",
    location: "Oak Grove Park entrance",
    assistance: "water",
    status: "completed",
    dueLabel: "Yesterday",
    photo: "/dog-pip.jpg",
  },
];

export const assistanceLabels: Record<AssistanceType, string> = {
  food: "Food",
  water: "Water",
  injured: "Injured",
  rescue: "Rescue",
};

export function filterDogs(list: Dog[], category: DogFilter, query: string): Dog[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return list.filter((dog) => {
    const matchesCategory = category === "all" || dog.assistance === category;
    const searchableText = `${dog.name} ${dog.location} ${dog.area}`.toLocaleLowerCase();
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}

export function updateTaskStatus(tasks: Task[], taskId: string, status: TaskStatus): Task[] {
  return tasks.map((task) => (task.id === taskId ? { ...task, status } : task));
}