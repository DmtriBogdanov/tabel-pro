import type {
  Prisma,
  PrismaClient,
} from "../../generated/prisma/client";

const departments = [
  "Администрация",
  "Отдел продаж",
  "Бухгалтерия",
  "Отдел информационных технологий",
  "Производственный отдел",
];

const positions = [
  "Директор",
  "Руководитель отдела",
  "Менеджер",
  "Бухгалтер",
  "Специалист по кадрам",
  "Инженер",
  "Системный администратор",
  "Оператор",
  "Кладовщик",
  "Охранник",
];

function shift(
  startMinutes: number,
  durationMinutes: number,
  breakMinutes = 0,
  breakStartOffsetMinutes: number | null = null,
) {
  return {
    startMinutes,
    durationMinutes,
    breakMinutes,
    breakStartOffsetMinutes,
  };
}

const standardShift = shift(540, 540, 60, 240);
const extendedShift = shift(540, 555, 60, 240);
const fridayShift = shift(540, 480, 60, 240);
const twelveHourShift = shift(480, 780, 60, 360);
const dailyShift = shift(480, 1440);

export const schedules = [
  {
    name: "5/2 — стандартный",
    description: "Понедельник — пятница, с 09:00 до 18:00",
    type: "WEEKLY",
    useProductionCalendar: true,
    pattern: [
      standardShift,
      standardShift,
      standardShift,
      standardShift,
      standardShift,
      null,
      null,
    ],
  },
  {
    name: "5/2 — сокращённая пятница",
    description: "40-часовая неделя с короткой пятницей",
    type: "WEEKLY",
    useProductionCalendar: true,
    pattern: [
      extendedShift,
      extendedShift,
      extendedShift,
      extendedShift,
      fridayShift,
      null,
      null,
    ],
  },
  {
    name: "2/2 — 12 часов",
    description: "Две рабочие смены и два выходных",
    type: "CYCLIC",
    useProductionCalendar: false,
    pattern: [
      twelveHourShift,
      twelveHourShift,
      null,
      null,
    ],
  },
  {
    name: "3/3 — 12 часов",
    description: "Три рабочие смены и три выходных",
    type: "CYCLIC",
    useProductionCalendar: false,
    pattern: [
      twelveHourShift,
      twelveHourShift,
      twelveHourShift,
      null,
      null,
      null,
    ],
  },
  {
    name: "1/3 — суточный",
    description: "Одна суточная смена и три дня отдыха",
    type: "CYCLIC",
    useProductionCalendar: false,
    pattern: [
      dailyShift,
      null,
      null,
      null,
    ],
  },
] satisfies Prisma.ScheduleCreateInput[];

export const absenceTypes = [
  {
    name: "Ежегодный оплачиваемый отпуск",
    code: "ОТ",
    color: "#2563EB",
    dayRule: "CALENDAR_DAYS_EXCEPT_HOLIDAYS",
    extendOnSickLeave: true,
  },
  {
    name: "Ежегодный дополнительный оплачиваемый отпуск",
    code: "ОД",
    color: "#0891B2",
    dayRule: "CALENDAR_DAYS_EXCEPT_HOLIDAYS",
    extendOnSickLeave: true,
  },
  {
    name: "Больничный самого сотрудника",
    code: "Б",
    color: "#DC2626",
    dayRule: "CALENDAR_DAYS",
    isPersonalSickLeave: true,
  },
  {
    name: "Больничный по уходу за членом семьи",
    code: "БУ",
    color: "#E11D48",
    dayRule: "CALENDAR_DAYS",
  },
  {
    name: "Отпуск без сохранения заработной платы",
    code: "ДО",
    color: "#D97706",
    dayRule: "CALENDAR_DAYS",
  },
  {
    name: "Командировка",
    code: "К",
    color: "#7C3AED",
    dayRule: "CALENDAR_DAYS",
    timeRule: "MANUAL",
  },
  {
    name: "Прогул",
    code: "ПР",
    color: "#BE123C",
    dayRule: "WORKING_DAYS",
  },
  {
    name: "Дополнительный неоплачиваемый выходной",
    code: "НВ",
    color: "#64748B",
    dayRule: "WORKING_DAYS",
  },
  {
    name: "Учебный отпуск",
    code: "У",
    color: "#0891B2",
    dayRule: "CALENDAR_DAYS",
  },
  {
    name: "Отпуск по беременности и родам",
    code: "Р",
    color: "#DB2777",
    dayRule: "CALENDAR_DAYS",
  },
  {
    name: "Отпуск по уходу за ребёнком",
    code: "ОЖ",
    color: "#9333EA",
    dayRule: "CALENDAR_DAYS",
  },
  {
    name: "Неявка по невыясненным причинам",
    code: "НН",
    color: "#EA580C",
    dayRule: "WORKING_DAYS",
  },
] satisfies Prisma.AbsenceTypeCreateInput[];

export async function seedReference(prisma: PrismaClient) {
  await prisma.$transaction(async (tx) => {
    for (const name of departments) {
      await tx.department.upsert({
        where: { name },
        update: {},
        create: { name },
      });
    }

    for (const name of positions) {
      await tx.position.upsert({
        where: { name },
        update: {},
        create: { name },
      });
    }

    for (const schedule of schedules) {
      await tx.schedule.upsert({
        where: { name: schedule.name },
        update: {},
        create: schedule,
      });
    }

    for (const absenceType of absenceTypes) {
      await tx.absenceType.upsert({
        where: { code: absenceType.code },
        update: {},
        create: absenceType,
      });
    }

    await tx.organization.upsert({
      where: { id: 1 },
      update: {},
      create: {
        id: 1,
        fullName: "Организация не настроена",
        timeZone: "Europe/Moscow",
        defaultWeeklyMinutes: 2400,
      },
    });
  }, { timeout: 30000 });

  console.log("Основные справочники подготовлены.");
}
