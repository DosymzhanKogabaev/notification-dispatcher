import { relations } from 'drizzle-orm';
import {
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const notificationType = pgEnum('notification_type', ['email', 'sms']);
export const notificationStatus = pgEnum('notification_status', [
  'queued',
  'retrying',
  'delivered',
  'failed',
]);

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull(),
  phone: text('phone'),
  preferredType: notificationType('preferred_type').notNull().default('email'),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
});

export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id),
  type: notificationType('type').notNull(),
  message: text('message').notNull(),
  status: notificationStatus('status').notNull().default('queued'),
  attempts: integer('attempts').notNull().default(0),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).notNull().defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  notifications: many(notifications),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));
