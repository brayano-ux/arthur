import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Pré-inscriptions scolaires
export const preRegistrations = mysqlTable("preRegistrations", {
  id: int("id").autoincrement().primaryKey(),
  studentFirstName: varchar("studentFirstName", { length: 100 }).notNull(),
  studentLastName: varchar("studentLastName", { length: 100 }).notNull(),
  dateOfBirth: varchar("dateOfBirth", { length: 10 }).notNull(), // YYYY-MM-DD
  parentFirstName: varchar("parentFirstName", { length: 100 }).notNull(),
  parentLastName: varchar("parentLastName", { length: 100 }).notNull(),
  parentEmail: varchar("parentEmail", { length: 320 }).notNull(),
  parentPhone: varchar("parentPhone", { length: 20 }).notNull(),
  cycle: mysqlEnum("cycle", ["maternelle", "primaire", "secondaire"]).notNull(),
  currentLevel: varchar("currentLevel", { length: 100 }),
  birthCertificatePath: varchar("birthCertificatePath", { length: 500 }),
  schoolReportPath: varchar("schoolReportPath", { length: 500 }),
  photoPath: varchar("photoPath", { length: 500 }),
  status: mysqlEnum("status", ["pending", "reviewed", "accepted", "rejected"]).default("pending").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PreRegistration = typeof preRegistrations.$inferSelect;
export type InsertPreRegistration = typeof preRegistrations.$inferInsert;

// Messages de contact
export const contactMessages = mysqlTable("contactMessages", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("firstName", { length: 100 }).notNull(),
  lastName: varchar("lastName", { length: 100 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "read", "responded"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = typeof contactMessages.$inferInsert;

// Articles et actualités
export const articles = mysqlTable("articles", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 300 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  imagePath: varchar("imagePath", { length: 500 }),
  category: varchar("category", { length: 100 }),
  isPublished: boolean("isPublished").default(false).notNull(),
  isInternal: boolean("isInternal").default(false).notNull(), // Visible uniquement dans l'espace famille
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Article = typeof articles.$inferSelect;
export type InsertArticle = typeof articles.$inferInsert;

// Bulletins scolaires (espace famille)
export const schoolReports = mysqlTable("schoolReports", {
  id: int("id").autoincrement().primaryKey(),
  studentName: varchar("studentName", { length: 200 }).notNull(),
  studentEmail: varchar("studentEmail", { length: 320 }).notNull(),
  cycle: mysqlEnum("cycle", ["maternelle", "primaire", "secondaire"]).notNull(),
  level: varchar("level", { length: 100 }).notNull(),
  term: varchar("term", { length: 50 }).notNull(), // "Term 1", "Term 2", etc.
  academicYear: varchar("academicYear", { length: 20 }).notNull(), // "2024-2025"
  reportPath: varchar("reportPath", { length: 500 }).notNull(),
  uploadedAt: timestamp("uploadedAt").defaultNow().notNull(),
});

export type SchoolReport = typeof schoolReports.$inferSelect;
export type InsertSchoolReport = typeof schoolReports.$inferInsert;

// Circulaires et communications internes
export const circulars = mysqlTable("circulars", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  content: text("content").notNull(),
  documentPath: varchar("documentPath", { length: 500 }),
  issuedAt: timestamp("issuedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Circular = typeof circulars.$inferSelect;
export type InsertCircular = typeof circulars.$inferInsert;
