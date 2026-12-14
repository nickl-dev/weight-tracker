import { relations } from "drizzle-orm/relations";
import { usersWeightTracker, entriesWeightTracker } from "./schema";

export const entriesWeightTrackerRelations = relations(entriesWeightTracker, ({one}) => ({
	usersWeightTracker: one(usersWeightTracker, {
		fields: [entriesWeightTracker.userId],
		references: [usersWeightTracker.id]
	}),
}));

export const usersWeightTrackerRelations = relations(usersWeightTracker, ({many}) => ({
	entriesWeightTrackers: many(entriesWeightTracker),
}));