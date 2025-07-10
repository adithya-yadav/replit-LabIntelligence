import { pgTable, text, serial, integer, boolean, timestamp, uuid, decimal, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User roles enum
export const userRoles = ['lab_director', 'technician', 'admin', 'receptionist', 'pathologist'] as const;
export type UserRole = typeof userRoles[number];

// Test status enum
export const testStatuses = ['pending', 'in_progress', 'completed', 'critical', 'cancelled'] as const;
export type TestStatus = typeof testStatuses[number];

// Priority levels enum
export const priorityLevels = ['low', 'medium', 'high', 'critical'] as const;
export type PriorityLevel = typeof priorityLevels[number];

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  role: text("role").$type<UserRole>().notNull(),
  profileImageUrl: text("profile_image_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Patients table
export const patients = pgTable("patients", {
  id: serial("id").primaryKey(),
  patientId: text("patient_id").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  dateOfBirth: timestamp("date_of_birth"),
  gender: text("gender"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),
  emergencyContact: text("emergency_contact"),
  emergencyPhone: text("emergency_phone"),
  medicalHistory: text("medical_history"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Test types table
export const testTypes = pgTable("test_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  description: text("description"),
  category: text("category"),
  normalRange: text("normal_range"),
  unit: text("unit"),
  preparationInstructions: text("preparation_instructions"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Tests table
export const tests = pgTable("tests", {
  id: serial("id").primaryKey(),
  testNumber: text("test_number").notNull().unique(),
  patientId: integer("patient_id").notNull(),
  testTypeId: integer("test_type_id").notNull(),
  requestedBy: integer("requested_by").notNull(),
  assignedTo: integer("assigned_to"),
  status: text("status").$type<TestStatus>().notNull().default('pending'),
  priority: text("priority").$type<PriorityLevel>().notNull().default('medium'),
  sampleCollectedAt: timestamp("sample_collected_at"),
  resultsCompletedAt: timestamp("results_completed_at"),
  results: jsonb("results"),
  notes: text("notes"),
  isAbnormal: boolean("is_abnormal").default(false),
  isCritical: boolean("is_critical").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Sample management table
export const samples = pgTable("samples", {
  id: serial("id").primaryKey(),
  sampleId: text("sample_id").notNull().unique(),
  testId: integer("test_id").notNull(),
  sampleType: text("sample_type").notNull(),
  collectionDate: timestamp("collection_date").notNull(),
  collectedBy: integer("collected_by").notNull(),
  storageLocation: text("storage_location"),
  storageConditions: text("storage_conditions"),
  expiryDate: timestamp("expiry_date"),
  status: text("status").notNull().default('collected'),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Reports table
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  reportId: text("report_id").notNull().unique(),
  testId: integer("test_id").notNull(),
  patientId: integer("patient_id").notNull(),
  generatedBy: integer("generated_by").notNull(),
  reviewedBy: integer("reviewed_by"),
  reportData: jsonb("report_data").notNull(),
  pdfPath: text("pdf_path"),
  isFinalized: boolean("is_finalized").default(false),
  finalizedAt: timestamp("finalized_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tasks table
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  assignedTo: integer("assigned_to").notNull(),
  createdBy: integer("created_by").notNull(),
  priority: text("priority").$type<PriorityLevel>().notNull().default('medium'),
  status: text("status").notNull().default('pending'),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Offline sync table for managing offline data
export const offlineSync = pgTable("offline_sync", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  tableName: text("table_name").notNull(),
  recordId: text("record_id").notNull(),
  operation: text("operation").notNull(), // 'create', 'update', 'delete'
  data: jsonb("data"),
  syncedAt: timestamp("synced_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  testsRequested: many(tests, { relationName: "requested_by" }),
  testsAssigned: many(tests, { relationName: "assigned_to" }),
  samplesCollected: many(samples),
  reportsGenerated: many(reports, { relationName: "generated_by" }),
  reportsReviewed: many(reports, { relationName: "reviewed_by" }),
  tasksAssigned: many(tasks, { relationName: "assigned_to" }),
  tasksCreated: many(tasks, { relationName: "created_by" }),
  offlineSync: many(offlineSync),
}));

export const patientsRelations = relations(patients, ({ many }) => ({
  tests: many(tests),
  reports: many(reports),
}));

export const testTypesRelations = relations(testTypes, ({ many }) => ({
  tests: many(tests),
}));

export const testsRelations = relations(tests, ({ one, many }) => ({
  patient: one(patients, { fields: [tests.patientId], references: [patients.id] }),
  testType: one(testTypes, { fields: [tests.testTypeId], references: [testTypes.id] }),
  requestedByUser: one(users, { fields: [tests.requestedBy], references: [users.id], relationName: "requested_by" }),
  assignedToUser: one(users, { fields: [tests.assignedTo], references: [users.id], relationName: "assigned_to" }),
  samples: many(samples),
  reports: many(reports),
}));

export const samplesRelations = relations(samples, ({ one }) => ({
  test: one(tests, { fields: [samples.testId], references: [tests.id] }),
  collectedByUser: one(users, { fields: [samples.collectedBy], references: [users.id] }),
}));

export const reportsRelations = relations(reports, ({ one }) => ({
  test: one(tests, { fields: [reports.testId], references: [tests.id] }),
  patient: one(patients, { fields: [reports.patientId], references: [patients.id] }),
  generatedByUser: one(users, { fields: [reports.generatedBy], references: [users.id], relationName: "generated_by" }),
  reviewedByUser: one(users, { fields: [reports.reviewedBy], references: [users.id], relationName: "reviewed_by" }),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  assignedToUser: one(users, { fields: [tasks.assignedTo], references: [users.id], relationName: "assigned_to" }),
  createdByUser: one(users, { fields: [tasks.createdBy], references: [users.id], relationName: "created_by" }),
}));

export const offlineSyncRelations = relations(offlineSync, ({ one }) => ({
  user: one(users, { fields: [offlineSync.userId], references: [users.id] }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPatientSchema = createInsertSchema(patients).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTestTypeSchema = createInsertSchema(testTypes).omit({
  id: true,
  createdAt: true,
});

export const insertTestSchema = createInsertSchema(tests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSampleSchema = createInsertSchema(samples).omit({
  id: true,
  createdAt: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOfflineSyncSchema = createInsertSchema(offlineSync).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Patient = typeof patients.$inferSelect;
export type InsertPatient = z.infer<typeof insertPatientSchema>;
export type TestType = typeof testTypes.$inferSelect;
export type InsertTestType = z.infer<typeof insertTestTypeSchema>;
export type Test = typeof tests.$inferSelect;
export type InsertTest = z.infer<typeof insertTestSchema>;
export type Sample = typeof samples.$inferSelect;
export type InsertSample = z.infer<typeof insertSampleSchema>;
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type OfflineSync = typeof offlineSync.$inferSelect;
export type InsertOfflineSync = z.infer<typeof insertOfflineSyncSchema>;
