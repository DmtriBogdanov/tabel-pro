
import "dotenv/config";

import { prisma } from "../lib/prisma";

import { seedReference } from "./seed-data/reference";
import { seedCalendar } from "./seed-data/calendar";
import { seedDemo } from "./seed-data/demo";

async function main() {
  const withDemo = process.argv.includes("--demo");

  console.log("Начинаем наполнение базы данных...");

  await seedReference(prisma);
  await seedCalendar(prisma);

  if (withDemo) {
    await seedDemo(prisma);
  }

  const counts = {
    Department: await prisma.department.count(),
    Position: await prisma.position.count(),
    Employee: await prisma.employee.count(),
    EmployeeTerms: await prisma.employeeTerms.count(),
    Schedule: await prisma.schedule.count(),
    EmployeeSchedule: await prisma.employeeSchedule.count(),
    AbsenceType: await prisma.absenceType.count(),
    Absence: await prisma.absence.count(),
    VacationPlan: await prisma.vacationPlan.count(),
    VacationAdjustment: await prisma.vacationAdjustment.count(),
    TimesheetOverride: await prisma.timesheetOverride.count(),
    CalendarDay: await prisma.calendarDay.count(),
    Organization: await prisma.organization.count(),
    Timesheet: await prisma.timesheet.count(),
    TimesheetEntry: await prisma.timesheetEntry.count(),
  };

  console.table(counts);

  console.log("Наполнение базы данных завершено!");
}

main()
  .catch((error) => {
    console.error("Ошибка наполнения базы данных:", error);

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
