import { describe, expect, it } from "vitest";
import {
  authenticateDemoUser,
  createCrudDemoMember,
  filterCrudDemoMembers,
  listCrudDemoMembers,
  removeCrudDemoMember,
  toCrudDemoFormValues,
  updateCrudDemoMember,
} from "@/services";

describe("auth service", () => {
  it("authenticates the demo credentials", async () => {
    const user = await authenticateDemoUser("admin", "admin123", { delayMs: 0 });
    const failed = await authenticateDemoUser("admin", "wrong", { delayMs: 0 });

    expect(user?.role).toBe("admin");
    expect(failed).toBeNull();
  });
});

describe("crud demo service", () => {
  it("supports create, update, filter, and remove", () => {
    const seedMembers = listCrudDemoMembers();
    const createdMembers = createCrudDemoMember(
      seedMembers,
      {
        name: "Jamie Stone",
        email: "jamie@example.com",
        role: "Template Owner",
        team: "Enablement",
        status: "active",
        enabled: true,
      },
      "Created now",
    );
    const createdRecord = createdMembers[0];
    const updatedMembers = updateCrudDemoMember(
      createdMembers,
      createdRecord.id,
      {
        ...toCrudDemoFormValues(createdRecord),
        team: "Operations",
      },
      "Updated now",
    );
    const filteredMembers = filterCrudDemoMembers(updatedMembers, {
      keyword: "jamie",
      status: "active",
    });
    const remainingMembers = removeCrudDemoMember(updatedMembers, createdRecord.id);

    expect(createdRecord.id).toBe("member_007");
    expect(createdRecord.lastActive).toBe("Created now");
    expect(updatedMembers[0]?.team).toBe("Operations");
    expect(updatedMembers[0]?.lastActive).toBe("Updated now");
    expect(filteredMembers).toHaveLength(1);
    expect(remainingMembers.some((record) => record.id === createdRecord.id)).toBe(
      false,
    );
  });
});
