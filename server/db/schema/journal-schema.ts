import { pgTable, text, timestamp, boolean, uuid } from 'drizzle-orm/pg-core';

export const journals = pgTable('journals', {
    id: uuid('id').primaryKey().defaultRandom(),
    title: text('title').notNull(),
    content: text('content').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    isPublished: boolean('is_published').default(false).notNull(),
});