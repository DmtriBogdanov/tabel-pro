-- CreateTable
CREATE TABLE "Position" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Employee" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "personnelNumber" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "middleName" TEXT,
    "hireDate" DATETIME NOT NULL,
    "dismissalDate" DATETIME,
    "phone" TEXT,
    "email" TEXT,
    "notes" TEXT,
    "isArchived" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Schedule" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "type" TEXT NOT NULL,
    "pattern" JSONB NOT NULL,
    "useProductionCalendar" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "EmployeeSchedule" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "employeeId" INTEGER NOT NULL,
    "scheduleId" INTEGER NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    "cycleStartDate" DATETIME,
    "cycleStartIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "EmployeeSchedule_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "EmployeeSchedule_scheduleId_fkey" FOREIGN KEY ("scheduleId") REFERENCES "Schedule" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AbsenceType" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT,
    "color" TEXT NOT NULL DEFAULT '#64748B',
    "dayRule" TEXT NOT NULL DEFAULT 'CALENDAR_DAYS',
    "timeRule" TEXT NOT NULL DEFAULT 'NO_WORK',
    "extendOnSickLeave" BOOLEAN NOT NULL DEFAULT false,
    "isPersonalSickLeave" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Absence" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "employeeId" INTEGER NOT NULL,
    "absenceTypeId" INTEGER NOT NULL,
    "vacationPlanId" INTEGER,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME NOT NULL,
    "documentNumber" TEXT,
    "documentDate" DATETIME,
    "notes" TEXT,
    "cancelledAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Absence_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Absence_absenceTypeId_fkey" FOREIGN KEY ("absenceTypeId") REFERENCES "AbsenceType" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Absence_vacationPlanId_fkey" FOREIGN KEY ("vacationPlanId") REFERENCES "VacationPlan" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TimesheetOverride" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "employeeId" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "workMinutes" INTEGER NOT NULL,
    "nightMinutes" INTEGER NOT NULL DEFAULT 0,
    "overtimeMinutes" INTEGER NOT NULL DEFAULT 0,
    "holidayOrDayOffMinutes" INTEGER NOT NULL DEFAULT 0,
    "partialAbsenceTypeId" INTEGER,
    "partialAbsenceMinutes" INTEGER,
    "reason" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TimesheetOverride_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "TimesheetOverride_partialAbsenceTypeId_fkey" FOREIGN KEY ("partialAbsenceTypeId") REFERENCES "AbsenceType" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CalendarDay" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL,
    "type" TEXT NOT NULL,
    "name" TEXT,
    "shorteningMinutes" INTEGER NOT NULL DEFAULT 0,
    "transferDate" DATETIME,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Organization" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT DEFAULT 1,
    "fullName" TEXT NOT NULL,
    "shortName" TEXT,
    "inn" TEXT,
    "kpp" TEXT,
    "okpo" TEXT,
    "address" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "directorName" TEXT,
    "directorPosition" TEXT,
    "timesheetResponsibleName" TEXT,
    "timesheetResponsiblePosition" TEXT,
    "timeZone" TEXT NOT NULL DEFAULT 'Europe/Moscow',
    "defaultWeeklyMinutes" INTEGER NOT NULL DEFAULT 2400,
    "defaultAccountingPeriodMonths" INTEGER,
    "timesheetTitle" TEXT NOT NULL DEFAULT 'Табель учета рабочего времени',
    "exportUseShortName" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Timesheet" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "version" INTEGER NOT NULL DEFAULT 1,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "documentNumber" TEXT,
    "documentDate" DATETIME,
    "organizationSnapshot" JSONB,
    "summarySnapshot" JSONB,
    "snapshotSchemaVersion" INTEGER NOT NULL DEFAULT 1,
    "revisionReason" TEXT,
    "closedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "TimesheetEntry" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "timesheetId" INTEGER NOT NULL,
    "employeeId" INTEGER NOT NULL,
    "date" DATETIME NOT NULL,
    "employeeFullName" TEXT NOT NULL,
    "personnelNumber" TEXT NOT NULL,
    "departmentIdSnapshot" INTEGER,
    "departmentName" TEXT,
    "positionIdSnapshot" INTEGER,
    "positionName" TEXT,
    "scheduleName" TEXT,
    "dayStatus" TEXT NOT NULL,
    "marks" JSONB NOT NULL,
    "plannedMinutes" INTEGER,
    "workMinutes" INTEGER,
    "nightMinutes" INTEGER,
    "overtimeMinutes" INTEGER,
    "holidayOrDayOffMinutes" INTEGER,
    "isManualOverride" BOOLEAN NOT NULL DEFAULT false,
    "overrideReason" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TimesheetEntry_timesheetId_fkey" FOREIGN KEY ("timesheetId") REFERENCES "Timesheet" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "TimesheetEntry_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "EmployeeTerms" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "employeeId" INTEGER NOT NULL,
    "departmentId" INTEGER,
    "positionId" INTEGER,
    "departmentName" TEXT,
    "positionName" TEXT,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    "weeklyMinutes" INTEGER NOT NULL,
    "accountingPeriodMonths" INTEGER,
    "accountingPeriodStartDate" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "EmployeeTerms_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "EmployeeTerms_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "Department" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "EmployeeTerms_positionId_fkey" FOREIGN KEY ("positionId") REFERENCES "Position" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "VacationPlan" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "employeeId" INTEGER NOT NULL,
    "absenceTypeId" INTEGER NOT NULL,
    "originalStartDate" DATETIME NOT NULL,
    "originalEndDate" DATETIME NOT NULL,
    "originalDays" INTEGER NOT NULL,
    "documentNumber" TEXT,
    "documentDate" DATETIME,
    "cancelledAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VacationPlan_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "VacationPlan_absenceTypeId_fkey" FOREIGN KEY ("absenceTypeId") REFERENCES "AbsenceType" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "VacationAdjustment" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "vacationPlanId" INTEGER NOT NULL,
    "sickLeaveId" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "restoredDays" INTEGER NOT NULL,
    "transferStartDate" DATETIME,
    "cancelledAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VacationAdjustment_vacationPlanId_fkey" FOREIGN KEY ("vacationPlanId") REFERENCES "VacationPlan" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "VacationAdjustment_sickLeaveId_fkey" FOREIGN KEY ("sickLeaveId") REFERENCES "Absence" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Department" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Department" ("id", "name") SELECT "id", "name" FROM "Department";
DROP TABLE "Department";
ALTER TABLE "new_Department" RENAME TO "Department";
CREATE UNIQUE INDEX "Department_name_key" ON "Department"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Position_name_key" ON "Position"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Employee_personnelNumber_key" ON "Employee"("personnelNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Schedule_name_key" ON "Schedule"("name");

-- CreateIndex
CREATE INDEX "EmployeeSchedule_scheduleId_idx" ON "EmployeeSchedule"("scheduleId");

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeSchedule_employeeId_validFrom_key" ON "EmployeeSchedule"("employeeId", "validFrom");

-- CreateIndex
CREATE UNIQUE INDEX "AbsenceType_name_key" ON "AbsenceType"("name");

-- CreateIndex
CREATE UNIQUE INDEX "AbsenceType_code_key" ON "AbsenceType"("code");

-- CreateIndex
CREATE INDEX "Absence_employeeId_startDate_endDate_idx" ON "Absence"("employeeId", "startDate", "endDate");

-- CreateIndex
CREATE INDEX "Absence_startDate_endDate_idx" ON "Absence"("startDate", "endDate");

-- CreateIndex
CREATE INDEX "Absence_absenceTypeId_idx" ON "Absence"("absenceTypeId");

-- CreateIndex
CREATE INDEX "Absence_vacationPlanId_idx" ON "Absence"("vacationPlanId");

-- CreateIndex
CREATE INDEX "TimesheetOverride_date_idx" ON "TimesheetOverride"("date");

-- CreateIndex
CREATE INDEX "TimesheetOverride_partialAbsenceTypeId_idx" ON "TimesheetOverride"("partialAbsenceTypeId");

-- CreateIndex
CREATE UNIQUE INDEX "TimesheetOverride_employeeId_date_key" ON "TimesheetOverride"("employeeId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "CalendarDay_date_key" ON "CalendarDay"("date");

-- CreateIndex
CREATE INDEX "Timesheet_status_idx" ON "Timesheet"("status");

-- CreateIndex
CREATE UNIQUE INDEX "Timesheet_year_month_version_key" ON "Timesheet"("year", "month", "version");

-- CreateIndex
CREATE INDEX "TimesheetEntry_timesheetId_date_idx" ON "TimesheetEntry"("timesheetId", "date");

-- CreateIndex
CREATE INDEX "TimesheetEntry_employeeId_date_idx" ON "TimesheetEntry"("employeeId", "date");

-- CreateIndex
CREATE INDEX "TimesheetEntry_timesheetId_departmentIdSnapshot_idx" ON "TimesheetEntry"("timesheetId", "departmentIdSnapshot");

-- CreateIndex
CREATE UNIQUE INDEX "TimesheetEntry_timesheetId_employeeId_date_key" ON "TimesheetEntry"("timesheetId", "employeeId", "date");

-- CreateIndex
CREATE INDEX "EmployeeTerms_departmentId_idx" ON "EmployeeTerms"("departmentId");

-- CreateIndex
CREATE INDEX "EmployeeTerms_positionId_idx" ON "EmployeeTerms"("positionId");

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeTerms_employeeId_validFrom_key" ON "EmployeeTerms"("employeeId", "validFrom");

-- CreateIndex
CREATE INDEX "VacationPlan_employeeId_originalStartDate_idx" ON "VacationPlan"("employeeId", "originalStartDate");

-- CreateIndex
CREATE INDEX "VacationPlan_absenceTypeId_idx" ON "VacationPlan"("absenceTypeId");

-- CreateIndex
CREATE INDEX "VacationAdjustment_sickLeaveId_idx" ON "VacationAdjustment"("sickLeaveId");

-- CreateIndex
CREATE UNIQUE INDEX "VacationAdjustment_vacationPlanId_sickLeaveId_key" ON "VacationAdjustment"("vacationPlanId", "sickLeaveId");
