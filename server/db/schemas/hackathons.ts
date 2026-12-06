import {
	text,
	pgTable,
	timestamp,
	boolean,
	integer,
	index,
	pgEnum,
	primaryKey,
} from "drizzle-orm/pg-core";
import { users } from "./auth";
import { defineRelationsPart } from "drizzle-orm";
import { generateId } from "@server/lib/utils";

export const hackathons = pgTable(
	"hackathons",
	{
		id: text("id").primaryKey().notNull().$defaultFn(generateId),
		name: text("name").notNull(),
		slug: text("").notNull().unique(),
		description: text(),
		location: text(),
		isOnline: boolean("is_online").notNull(),
		startDate: text("start_date").notNull(),
		endDate: text("end_date").notNull(),
		registrationStartDate: text("registration_start_date"),
		registrationEndDate: text("registration_end_date"),
		maxTeamSize: integer("max_team_size").notNull().default(4),
		website: text(),
		bannerUrl: text("banner_url"),
		logoUrl: text("logo_url"),
		ownerId: text("owner_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		createdAt: timestamp("created_at").notNull().defaultNow(),
		updatedAt: timestamp("updated_at")
			.notNull()
			.defaultNow()
			.$onUpdate(() => /* @__PURE__ */ new Date()),
	},
	(t) => [
		index("hackathons_user_idx").on(t.ownerId),
		index("hackathons_online_idx").on(t.isOnline),
	],
);

export const participantRole = pgEnum("participants_role", [
	"PARTICIPANT",
	"ADMIN",
] as const);

export const participants = pgTable(
	"participants",
	{
		userId: text("user_id")
			.notNull()
			.references(() => users.id, { onDelete: "cascade" }),
		hackathonId: text("hackathon_id")
			.notNull()
			.references(() => hackathons.id, { onDelete: "cascade" }),
		role: participantRole().notNull().default("PARTICIPANT"),
	},
	(t) => [
		primaryKey({ columns: [t.userId, t.hackathonId] }),
		index("participants_user_id_idx").on(t.userId),
		index("participants_hackathon_id_idx").on(t.hackathonId),
	],
);

export const hackathonRelations = defineRelationsPart(
	{ hackathons, users, participants },
	(r) => ({
		hackathons: {
			owner: r.one.users({
				from: r.hackathons.ownerId,
				to: r.users.id,
			}),
		},
		participants: {
			user: r.one.users({
				from: r.participants.userId,
				to: r.users.id,
			}),
			hackathon: r.one.hackathons({
				from: r.participants.hackathonId,
				to: r.hackathons.id,
			}),
		},
	}),
);

export type Hackathon = typeof hackathons.$inferSelect;
export type CreateHackathon = typeof hackathons.$inferInsert;
