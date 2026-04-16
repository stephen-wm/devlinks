import { relations } from 'drizzle-orm';
import { pgTable, text, timestamp, integer, index } from 'drizzle-orm/pg-core';
import { user } from './auth-schema';

export const links = pgTable('links', {
	id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
	userId: text('user_id').notNull().references(() => user.id, {
		onDelete: 'cascade'
	}),
	title: text('title').notNull(),
	url: text('url').notNull(),
	platform: text('platform').notNull(),
	displayOrder: integer('display_order').default(0).notNull(),
	clicks: integer('clicks').default(0).notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
	updatedAt: timestamp("updatedAt")
		.defaultNow()
		.$onUpdate(() => new Date ())
		.notNull(),
}, (table) => [index('links_userId_idx').on(table.userId)]);

export const linksRelations = relations(links, ({ one }) => ({
	user: one(user, {
		fields: [links.userId],
		references: [user.id]
	}),
}))
