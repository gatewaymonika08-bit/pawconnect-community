import { describe, expect, it } from "vitest";

import { dogs, filterDogs, initialTasks, updateTaskStatus } from "@/lib/pawconnect-data";

describe("PAWCONNECT demo data interactions", () => {
  it("filters dogs by assistance category and location text", () => {
    expect(filterDogs(dogs, "food", "cedar").map((dog) => dog.id)).toEqual(["milo"]);
    expect(filterDogs(dogs, "all", "northside").map((dog) => dog.id)).toEqual(["pip"]);
    expect(filterDogs(dogs, "water", "no matching street")).toEqual([]);
  });

  it("moves a task into the selected status without changing other tasks", () => {
    const accepted = updateTaskStatus(initialTasks, "task-bean-rescue", "accepted");
    expect(accepted.find((task) => task.id === "task-bean-rescue")?.status).toBe("accepted");
    expect(accepted.find((task) => task.id === "task-pip-water")?.status).toBe("completed");

    const completed = updateTaskStatus(accepted, "task-milo-food", "completed");
    expect(completed.find((task) => task.id === "task-milo-food")?.status).toBe("completed");
  });
});