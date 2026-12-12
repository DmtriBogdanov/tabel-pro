
import assert from "node:assert/strict";

import type {
  PrismaClient,
} from "../../generated/prisma/client";

import { calendarDate } from "./calendar";
import { schedules } from "./reference";

export async function seedDemo(prisma: PrismaClient) {
  await prisma.$transaction(async (tx) => {
    const employeeCount = await tx.employee.count();

    if (employeeCount > 0) {
      console.log(
        "Демо-наполнение пропущено: сотрудники уже существуют.",
      );

      return;
    }

    const hireDate = calendarDate("2026-12-01");

    const employees = [
      {
        personnelNumber: "ДЕМО-001",
        lastName: "Иванов",
        firstName: "Иван",
        middleName: "Иванович",
        department: "Отдел продаж",
        position: "Менеджер",
        schedule: "5/2 — сокращённая пятница",
        cycleStartDate: null,
        accountingPeriodMonths: null,
      },
      {
        personnelNumber: "ДЕМО-002",
        lastName: "Петров",
        firstName: "Александр",
        middleName: "Сергеевич",
        department: "Производственный отдел",
        position: "Оператор",
        schedule: "2/2 — 12 часов",
        cycleStartDate: calendarDate("2026-12-03"),
        accountingPeriodMonths: 3,
      },
      {
        personnelNumber: "ДЕМО-003",
        lastName: "Сидорова",
        firstName: "Мария",
        middleName: "Викторовна",
        department: "Бухгалтерия",
        position: "Бухгалтер",
        schedule: "5/2 — стандартный",
        cycleStartDate: null,
        accountingPeriodMonths: null,
      },
    ];

    const employeeIds = new Map<string, number>();

    for (const data of employees) {
      const department = await tx.department.findUniqueOrThrow({
        where: { name: data.department },
      });

      const position = await tx.position.findUniqueOrThrow({
        where: { name: data.position },
      });

      const schedule = await tx.schedule.findUniqueOrThrow({
        where: { name: data.schedule },
      });

      const expectedSchedule = schedules.find(
        (item) => item.name === data.schedule,
      );

      assert.ok(expectedSchedule);
      assert.equal(schedule.type, expectedSchedule.type);
      assert.equal(
        schedule.useProductionCalendar,
        expectedSchedule.useProductionCalendar,
      );
      assert.deepEqual(
        schedule.pattern,
        expectedSchedule.pattern,
      );

      assert.ok(department.isActive);
      assert.ok(position.isActive);
      assert.ok(schedule.isActive);

      const employee = await tx.employee.create({
        data: {
          personnelNumber: data.personnelNumber,
          lastName: data.lastName,
          firstName: data.firstName,
          middleName: data.middleName,
          hireDate,
          notes: "Демонстрационный сотрудник",
        },
      });

      await tx.employeeTerms.create({
        data: {
          employeeId: employee.id,
          departmentId: department.id,
          departmentName: department.name,
          positionId: position.id,
          positionName: position.name,
          validFrom: hireDate,
          weeklyMinutes: 2400,
          accountingPeriodMonths:
          data.accountingPeriodMonths,
          accountingPeriodStartDate:
            data.accountingPeriodMonths
              ? hireDate
              : null,
        },
      });

      await tx.employeeSchedule.create({
        data: {
          employeeId: employee.id,
          scheduleId: schedule.id,
          validFrom: hireDate,
          cycleStartDate: data.cycleStartDate,
          cycleStartIndex: 0,
        },
      });

      employeeIds.set(
        data.personnelNumber,
        employee.id,
      );
    }

    function getEmployeeId(personnelNumber: string) {
      const id = employeeIds.get(personnelNumber);

      assert.ok(id !== undefined);

      return id;
    }

    const ivanovId = getEmployeeId("ДЕМО-001");
    const petrovId = getEmployeeId("ДЕМО-002");
    const sidorovaId = getEmployeeId("ДЕМО-003");

    const vacation = await tx.absenceType.findUniqueOrThrow({
      where: { code: "ОТ" },
    });

    const sickLeave = await tx.absenceType.findUniqueOrThrow({
      where: { code: "Б" },
    });

    assert.ok(vacation.isActive);
    assert.ok(vacation.extendOnSickLeave);
    assert.equal(
      vacation.dayRule,
      "CALENDAR_DAYS_EXCEPT_HOLIDAYS",
    );
    assert.equal(vacation.timeRule, "NO_WORK");

    assert.ok(sickLeave.isActive);
    assert.ok(sickLeave.isPersonalSickLeave);
    assert.equal(sickLeave.dayRule, "CALENDAR_DAYS");
    assert.equal(sickLeave.timeRule, "NO_WORK");

    // Больничный Петрова на границе двух лет
    await tx.absence.create({
      data: {
        employeeId: petrovId,
        absenceTypeId: sickLeave.id,
        startDate: calendarDate("2026-12-28"),
        endDate: calendarDate("2027-01-05"),
        notes: "Демонстрационный больничный",
      },
    });

    // Исходный отпуск Сидоровой на 14 дней
    const vacationPlan = await tx.vacationPlan.create({
      data: {
        employeeId: sidorovaId,
        absenceTypeId: vacation.id,
        originalStartDate: calendarDate("2026-12-10"),
        originalEndDate: calendarDate("2026-12-23"),
        originalDays: 14,
        documentNumber: "ДЕМО-ОТ-001",
        documentDate: calendarDate("2026-12-01"),
      },
    });

    // Больничный во время отпуска
    const absence = await tx.absence.create({
      data: {
        employeeId: sidorovaId,
        absenceTypeId: sickLeave.id,
        startDate: calendarDate("2026-12-15"),
        endDate: calendarDate("2026-12-18"),
        notes: "Больничный во время ежегодного отпуска",
      },
    });

    // Решение о продлении отпуска на 4 дня
    await tx.vacationAdjustment.create({
      data: {
        vacationPlanId: vacationPlan.id,
        sickLeaveId: absence.id,
        type: "EXTEND",
        restoredDays: 4,
      },
    });

    // Фактические периоды отпуска после продления
    await tx.absence.createMany({
      data: [
        {
          employeeId: sidorovaId,
          absenceTypeId: vacation.id,
          vacationPlanId: vacationPlan.id,
          startDate: calendarDate("2026-12-10"),
          endDate: calendarDate("2026-12-14"),
          documentNumber: vacationPlan.documentNumber,
          documentDate: vacationPlan.documentDate,
        },
        {
          employeeId: sidorovaId,
          absenceTypeId: vacation.id,
          vacationPlanId: vacationPlan.id,
          startDate: calendarDate("2026-12-19"),
          endDate: calendarDate("2026-12-27"),
          documentNumber: vacationPlan.documentNumber,
          documentDate: vacationPlan.documentDate,
        },
      ],
    });

    // Дополнительный час работы Иванова
    await tx.timesheetOverride.create({
      data: {
        employeeId: ivanovId,
        date: calendarDate("2026-12-14"),
        workMinutes: 555,
        nightMinutes: 0,
        overtimeMinutes: 60,
        holidayOrDayOffMinutes: 0,
        reason: "Демонстрационная сверхурочная работа",
      },
    });

    console.log("Демонстрационные данные подготовлены.");
  }, { timeout: 30000 });
}
