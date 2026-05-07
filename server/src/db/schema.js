const { relations, sql } = require('drizzle-orm')
const {
  mysqlTable,
  varchar,
  datetime,
  int,
  decimal,
  boolean,
  uniqueIndex,
} = require('drizzle-orm/mysql-core')

const users = mysqlTable(
  'users',
  {
    id: int('id').autoincrement().primaryKey(),
    email: varchar('email', { length: 255 }).notNull(),
    passwordHash: varchar('password_hash', { length: 255 }).notNull(),
    createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  },
  (table) => ({
    emailUnique: uniqueIndex('users_email_unique').on(table.email),
  }),
)

const clients = mysqlTable('clients', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 150 }).notNull(),
  hourlyRate: decimal('hourly_rate', { precision: 10, scale: 2 }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
})

const projects = mysqlTable('projects', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  clientId: int('client_id').notNull().references(() => clients.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 150 }).notNull(),
  description: varchar('description', { length: 500 }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
})

const categories = mysqlTable(
  'categories',
  {
    id: int('id').autoincrement().primaryKey(),
    name: varchar('name', { length: 80 }).notNull(),
    color: varchar('color', { length: 20 }),
    isSystem: boolean('is_system').default(true).notNull(),
  },
  (table) => ({
    categoryNameUnique: uniqueIndex('categories_name_unique').on(table.name),
  }),
)

const sessions = mysqlTable('sessions', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  clientId: int('client_id').references(() => clients.id, { onDelete: 'set null' }),
  projectId: int('project_id').references(() => projects.id, { onDelete: 'set null' }),
  title: varchar('title', { length: 255 }),
  startedAt: datetime('started_at').notNull(),
  endedAt: datetime('ended_at'),
  totalSeconds: int('total_seconds', { unsigned: true }).notNull().default(0),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
})

const timeEntries = mysqlTable('time_entries', {
  id: int('id').autoincrement().primaryKey(),
  sessionId: int('session_id').notNull().references(() => sessions.id, { onDelete: 'cascade' }),
  categoryId: int('category_id').notNull().references(() => categories.id, { onDelete: 'restrict' }),
  durationSeconds: int('duration_seconds', { unsigned: true }).notNull().default(0),
})

const usersRelations = relations(users, ({ many }) => ({
  clients: many(clients),
  projects: many(projects),
  sessions: many(sessions),
}))

const clientsRelations = relations(clients, ({ one, many }) => ({
  user: one(users, { fields: [clients.userId], references: [users.id] }),
  projects: many(projects),
  sessions: many(sessions),
}))

const projectsRelations = relations(projects, ({ one, many }) => ({
  user: one(users, { fields: [projects.userId], references: [users.id] }),
  client: one(clients, { fields: [projects.clientId], references: [clients.id] }),
  sessions: many(sessions),
}))

const sessionsRelations = relations(sessions, ({ one, many }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
  client: one(clients, { fields: [sessions.clientId], references: [clients.id] }),
  project: one(projects, { fields: [sessions.projectId], references: [projects.id] }),
  timeEntries: many(timeEntries),
}))

const timeEntriesRelations = relations(timeEntries, ({ one }) => ({
  session: one(sessions, { fields: [timeEntries.sessionId], references: [sessions.id] }),
  category: one(categories, { fields: [timeEntries.categoryId], references: [categories.id] }),
}))

const categoriesRelations = relations(categories, ({ many }) => ({
  timeEntries: many(timeEntries),
}))

module.exports = {
  users,
  clients,
  projects,
  categories,
  sessions,
  timeEntries,
  usersRelations,
  clientsRelations,
  projectsRelations,
  sessionsRelations,
  timeEntriesRelations,
  categoriesRelations,
}
