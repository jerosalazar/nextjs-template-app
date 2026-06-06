import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const exampleTable = pgTable("example_table", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
