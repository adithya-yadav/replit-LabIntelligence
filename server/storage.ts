import {
  users,
  patients,
  testTypes,
  tests,
  samples,
  reports,
  tasks,
  offlineSync,
  type User,
  type InsertUser,
  type Patient,
  type InsertPatient,
  type TestType,
  type InsertTestType,
  type Test,
  type InsertTest,
  type Sample,
  type InsertSample,
  type Report,
  type InsertReport,
  type Task,
  type InsertTask,
  type OfflineSync,
  type InsertOfflineSync,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, like, count, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User>;
  getUsers(): Promise<User[]>;
  getUsersByRole(role: string): Promise<User[]>;

  // Patient operations
  getPatient(id: number): Promise<Patient | undefined>;
  getPatientByPatientId(patientId: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: number, patient: Partial<InsertPatient>): Promise<Patient>;
  getPatients(limit?: number, offset?: number): Promise<Patient[]>;
  searchPatients(query: string): Promise<Patient[]>;
  getPatientsCount(): Promise<number>;

  // Test type operations
  getTestType(id: number): Promise<TestType | undefined>;
  getTestTypes(): Promise<TestType[]>;
  createTestType(testType: InsertTestType): Promise<TestType>;
  updateTestType(id: number, testType: Partial<InsertTestType>): Promise<TestType>;

  // Test operations
  getTest(id: number): Promise<Test | undefined>;
  getTestByTestNumber(testNumber: string): Promise<Test | undefined>;
  createTest(test: InsertTest): Promise<Test>;
  updateTest(id: number, test: Partial<InsertTest>): Promise<Test>;
  getTests(limit?: number, offset?: number): Promise<Test[]>;
  getTestsByPatient(patientId: number): Promise<Test[]>;
  getTestsByStatus(status: string): Promise<Test[]>;
  getTestsByPriority(priority: string): Promise<Test[]>;
  getRecentTests(limit: number): Promise<Test[]>;
  getTestsCount(): Promise<number>;
  getPendingTestsCount(): Promise<number>;
  getCriticalTestsCount(): Promise<number>;

  // Sample operations
  getSample(id: number): Promise<Sample | undefined>;
  getSampleBySampleId(sampleId: string): Promise<Sample | undefined>;
  createSample(sample: InsertSample): Promise<Sample>;
  updateSample(id: number, sample: Partial<InsertSample>): Promise<Sample>;
  getSamplesByTest(testId: number): Promise<Sample[]>;

  // Report operations
  getReport(id: number): Promise<Report | undefined>;
  getReportByReportId(reportId: string): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  updateReport(id: number, report: Partial<InsertReport>): Promise<Report>;
  getReportsByPatient(patientId: number): Promise<Report[]>;
  getReportsByTest(testId: number): Promise<Report[]>;

  // Task operations
  getTask(id: number): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: number, task: Partial<InsertTask>): Promise<Task>;
  getTasksByUser(userId: number): Promise<Task[]>;
  getPendingTasks(userId?: number): Promise<Task[]>;

  // Offline sync operations
  createOfflineSync(sync: InsertOfflineSync): Promise<OfflineSync>;
  getPendingSync(userId: number): Promise<OfflineSync[]>;
  markSyncProcessed(id: number): Promise<void>;

  // Dashboard metrics
  getDashboardMetrics(): Promise<{
    todaysTests: number;
    pendingResults: number;
    activePatients: number;
    criticalAlerts: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: number, updateUser: Partial<InsertUser>): Promise<User> {
    const [user] = await db.update(users).set({ ...updateUser, updatedAt: new Date() }).where(eq(users.id, id)).returning();
    return user;
  }

  async getUsers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.isActive, true));
  }

  async getUsersByRole(role: string): Promise<User[]> {
    return await db.select().from(users).where(and(eq(users.role, role), eq(users.isActive, true)));
  }

  // Patient operations
  async getPatient(id: number): Promise<Patient | undefined> {
    const [patient] = await db.select().from(patients).where(eq(patients.id, id));
    return patient || undefined;
  }

  async getPatientByPatientId(patientId: string): Promise<Patient | undefined> {
    const [patient] = await db.select().from(patients).where(eq(patients.patientId, patientId));
    return patient || undefined;
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const [patient] = await db.insert(patients).values(insertPatient).returning();
    return patient;
  }

  async updatePatient(id: number, updatePatient: Partial<InsertPatient>): Promise<Patient> {
    const [patient] = await db.update(patients).set({ ...updatePatient, updatedAt: new Date() }).where(eq(patients.id, id)).returning();
    return patient;
  }

  async getPatients(limit = 50, offset = 0): Promise<Patient[]> {
    return await db.select().from(patients).limit(limit).offset(offset).orderBy(desc(patients.createdAt));
  }

  async searchPatients(query: string): Promise<Patient[]> {
    return await db.select().from(patients).where(
      or(
        like(patients.firstName, `%${query}%`),
        like(patients.lastName, `%${query}%`),
        like(patients.patientId, `%${query}%`),
        like(patients.email, `%${query}%`),
        like(patients.phone, `%${query}%`)
      )
    );
  }

  async getPatientsCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(patients);
    return result.count;
  }

  // Test type operations
  async getTestType(id: number): Promise<TestType | undefined> {
    const [testType] = await db.select().from(testTypes).where(eq(testTypes.id, id));
    return testType || undefined;
  }

  async getTestTypes(): Promise<TestType[]> {
    return await db.select().from(testTypes).where(eq(testTypes.isActive, true));
  }

  async createTestType(insertTestType: InsertTestType): Promise<TestType> {
    const [testType] = await db.insert(testTypes).values(insertTestType).returning();
    return testType;
  }

  async updateTestType(id: number, updateTestType: Partial<InsertTestType>): Promise<TestType> {
    const [testType] = await db.update(testTypes).set(updateTestType).where(eq(testTypes.id, id)).returning();
    return testType;
  }

  // Test operations
  async getTest(id: number): Promise<Test | undefined> {
    const [test] = await db.select().from(tests).where(eq(tests.id, id));
    return test || undefined;
  }

  async getTestByTestNumber(testNumber: string): Promise<Test | undefined> {
    const [test] = await db.select().from(tests).where(eq(tests.testNumber, testNumber));
    return test || undefined;
  }

  async createTest(insertTest: InsertTest): Promise<Test> {
    const [test] = await db.insert(tests).values(insertTest).returning();
    return test;
  }

  async updateTest(id: number, updateTest: Partial<InsertTest>): Promise<Test> {
    const [test] = await db.update(tests).set({ ...updateTest, updatedAt: new Date() }).where(eq(tests.id, id)).returning();
    return test;
  }

  async getTests(limit = 50, offset = 0): Promise<Test[]> {
    return await db.select().from(tests).limit(limit).offset(offset).orderBy(desc(tests.createdAt));
  }

  async getTestsByPatient(patientId: number): Promise<Test[]> {
    return await db.select().from(tests).where(eq(tests.patientId, patientId)).orderBy(desc(tests.createdAt));
  }

  async getTestsByStatus(status: string): Promise<Test[]> {
    return await db.select().from(tests).where(eq(tests.status, status)).orderBy(desc(tests.createdAt));
  }

  async getTestsByPriority(priority: string): Promise<Test[]> {
    return await db.select().from(tests).where(eq(tests.priority, priority)).orderBy(desc(tests.createdAt));
  }

  async getRecentTests(limit: number): Promise<Test[]> {
    return await db.select().from(tests).limit(limit).orderBy(desc(tests.createdAt));
  }

  async getTestsCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(tests);
    return result.count;
  }

  async getPendingTestsCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(tests).where(eq(tests.status, 'pending'));
    return result.count;
  }

  async getCriticalTestsCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(tests).where(eq(tests.isCritical, true));
    return result.count;
  }

  // Sample operations
  async getSample(id: number): Promise<Sample | undefined> {
    const [sample] = await db.select().from(samples).where(eq(samples.id, id));
    return sample || undefined;
  }

  async getSampleBySampleId(sampleId: string): Promise<Sample | undefined> {
    const [sample] = await db.select().from(samples).where(eq(samples.sampleId, sampleId));
    return sample || undefined;
  }

  async createSample(insertSample: InsertSample): Promise<Sample> {
    const [sample] = await db.insert(samples).values(insertSample).returning();
    return sample;
  }

  async updateSample(id: number, updateSample: Partial<InsertSample>): Promise<Sample> {
    const [sample] = await db.update(samples).set(updateSample).where(eq(samples.id, id)).returning();
    return sample;
  }

  async getSamplesByTest(testId: number): Promise<Sample[]> {
    return await db.select().from(samples).where(eq(samples.testId, testId));
  }

  // Report operations
  async getReport(id: number): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report || undefined;
  }

  async getReportByReportId(reportId: string): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.reportId, reportId));
    return report || undefined;
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const [report] = await db.insert(reports).values(insertReport).returning();
    return report;
  }

  async updateReport(id: number, updateReport: Partial<InsertReport>): Promise<Report> {
    const [report] = await db.update(reports).set({ ...updateReport, updatedAt: new Date() }).where(eq(reports.id, id)).returning();
    return report;
  }

  async getReportsByPatient(patientId: number): Promise<Report[]> {
    return await db.select().from(reports).where(eq(reports.patientId, patientId)).orderBy(desc(reports.createdAt));
  }

  async getReportsByTest(testId: number): Promise<Report[]> {
    return await db.select().from(reports).where(eq(reports.testId, testId));
  }

  // Task operations
  async getTask(id: number): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task || undefined;
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const [task] = await db.insert(tasks).values(insertTask).returning();
    return task;
  }

  async updateTask(id: number, updateTask: Partial<InsertTask>): Promise<Task> {
    const [task] = await db.update(tasks).set({ ...updateTask, updatedAt: new Date() }).where(eq(tasks.id, id)).returning();
    return task;
  }

  async getTasksByUser(userId: number): Promise<Task[]> {
    return await db.select().from(tasks).where(eq(tasks.assignedTo, userId)).orderBy(desc(tasks.createdAt));
  }

  async getPendingTasks(userId?: number): Promise<Task[]> {
    const conditions = [eq(tasks.status, 'pending')];
    if (userId) {
      conditions.push(eq(tasks.assignedTo, userId));
    }
    return await db.select().from(tasks).where(and(...conditions)).orderBy(desc(tasks.createdAt));
  }

  // Offline sync operations
  async createOfflineSync(insertSync: InsertOfflineSync): Promise<OfflineSync> {
    const [sync] = await db.insert(offlineSync).values(insertSync).returning();
    return sync;
  }

  async getPendingSync(userId: number): Promise<OfflineSync[]> {
    return await db.select().from(offlineSync).where(and(eq(offlineSync.userId, userId), eq(offlineSync.syncedAt, null)));
  }

  async markSyncProcessed(id: number): Promise<void> {
    await db.update(offlineSync).set({ syncedAt: new Date() }).where(eq(offlineSync.id, id));
  }

  // Dashboard metrics
  async getDashboardMetrics(): Promise<{
    todaysTests: number;
    pendingResults: number;
    activePatients: number;
    criticalAlerts: number;
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [todaysTestsResult] = await db.select({ count: count() }).from(tests).where(sql`DATE(${tests.createdAt}) = DATE(${today})`);
    const [pendingResultsResult] = await db.select({ count: count() }).from(tests).where(eq(tests.status, 'pending'));
    const [activePatientsResult] = await db.select({ count: count() }).from(patients);
    const [criticalAlertsResult] = await db.select({ count: count() }).from(tests).where(eq(tests.isCritical, true));

    return {
      todaysTests: todaysTestsResult.count,
      pendingResults: pendingResultsResult.count,
      activePatients: activePatientsResult.count,
      criticalAlerts: criticalAlertsResult.count,
    };
  }
}

export const storage = new DatabaseStorage();
