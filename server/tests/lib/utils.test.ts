import { generateId } from "@server/lib/utils";
import { describe, it, expect } from "bun:test";

describe("generateId", () => {
	it("should generate a unique ID without hyphens", () => {
		const id = generateId();
		expect(id).toBeString();
		expect(id).not.toContain("-");
		expect(id).toHaveLength(32); // UUID without hyphens has 32 characters
	});
});
