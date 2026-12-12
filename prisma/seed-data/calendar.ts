import type {
  Prisma,
  PrismaClient,
} from "../../generated/prisma/client";

type SupportedYear = 2026 | 2027;

type CalendarDayData = Omit<
  Prisma.CalendarDayCreateManyInput,
  "date" | "transferDate"
> & {
  date: Date;
  transferDate: Date | null;
};

export function calendarDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

// Федеральные нерабочие праздничные дни
const holidays: Record<string, string> = {
  "01-01": "Новогодние каникулы",
  "01-02": "Новогодние каникулы",
  "01-03": "Новогодние каникулы",
  "01-04": "Новогодние каникулы",
  "01-05": "Новогодние каникулы",
  "01-06": "Новогодние каникулы",
  "01-07": "Рождество Христово",
  "01-08": "Новогодние каникулы",
  "02-23": "День защитника Отечества",
  "03-08": "Международный женский день",
  "05-01": "Праздник Весны и Труда",
  "05-09": "День Победы",
  "06-12": "День России",
  "11-04": "День народного единства",
};

// Перенесённые выходные: новая дата -> исходная дата
const transferredDaysOff: Record<
  SupportedYear,
  Record<string, string>
> = {
  2026: {
    "01-09": "01-03",
    "03-09": "03-08",
    "05-11": "05-09",
    "12-31": "01-04",
  },
  2027: {
    "02-22": "02-20",
    "05-03": "05-01",
    "05-10": "05-09",
    "06-14": "06-12",
    "11-05": "01-02",
    "12-31": "01-03",
  },
};

// Перенесённые рабочие дни
const transferredWorkdays: Record<
  SupportedYear,
  Record<string, string>
> = {
  2026: {},
  2027: {
    "02-20": "02-22",
  },
};

// Сокращение рабочего дня на один час
const shortenedDays: Record<SupportedYear, string[]> = {
  2026: ["04-30", "05-08", "06-11", "11-03"],
  2027: ["02-20", "04-30", "06-11", "11-03"],
};

export function generateCalendar(
  year: SupportedYear,
): CalendarDayData[] {
  const result: CalendarDayData[] = [];

  const date = new Date(Date.UTC(year, 0, 1));

  while (date.getUTCFullYear() === year) {
    const key = date.toISOString().slice(5, 10);
    const weekday = date.getUTCDay();

    const isWeekend = weekday === 0 || weekday === 6;

    const day: CalendarDayData = {
      date: new Date(date),
      type: isWeekend ? "WEEKEND" : "WORKDAY",
      name: null,
      shorteningMinutes: 0,
      transferDate: null,
    };

    const holiday = holidays[key];
    const dayOffSource = transferredDaysOff[year][key];
    const workdaySource = transferredWorkdays[year][key];

    if (holiday) {
      day.type = "HOLIDAY";
      day.name = holiday;
    } else if (dayOffSource) {
      day.type = "TRANSFERRED_DAY_OFF";
      day.name = "Перенесённый выходной";
      day.transferDate = calendarDate(
        `${year}-${dayOffSource}`,
      );
    } else if (workdaySource) {
      day.type = "TRANSFERRED_WORKDAY";
      day.name = "Перенесённый рабочий день";
      day.transferDate = calendarDate(
        `${year}-${workdaySource}`,
      );
    }

    const isWorkday =
      day.type === "WORKDAY" ||
      day.type === "TRANSFERRED_WORKDAY";

    if (isWorkday && shortenedDays[year].includes(key)) {
      day.shorteningMinutes = 60;
      day.name = day.name
        ? `${day.name}, сокращённый`
        : "Предпраздничный день";
    }

    result.push(day);

    date.setUTCDate(date.getUTCDate() + 1);
  }

  return result;
}

function validateCalendar(
  year: SupportedYear,
  days: CalendarDayData[],
) {
  const workdays = days.filter(
    (day) =>
      day.type === "WORKDAY" ||
      day.type === "TRANSFERRED_WORKDAY",
  );

  const shortening = workdays.reduce(
    (sum, day) => sum + (day.shorteningMinutes ?? 0),
    0,
  );

  const normMinutes = workdays.length * 480 - shortening;

  if (
    days.length !== 365 ||
    workdays.length !== 247 ||
    shortening !== 240 ||
    normMinutes !== 118320
  ) {
    throw new Error(
      `Производственный календарь ${year} не прошёл проверку`,
    );
  }
}

export async function seedCalendar(prisma: PrismaClient) {
  const years: SupportedYear[] = [2026, 2027];

  for (const year of years) {
    const days = generateCalendar(year);

    validateCalendar(year, days);

    const inserted = await prisma.$transaction(async (tx) => {
      const existingDays = await tx.calendarDay.findMany({
        where: {
          date: {
            gte: calendarDate(`${year}-01-01`),
            lt: calendarDate(`${year + 1}-01-01`),
          },
        },
        select: {
          date: true,
        },
      });

      const existingDates = new Set(
        existingDays.map((day) => day.date.getTime()),
      );

      const missingDays = days.filter(
        (day) => !existingDates.has(day.date.getTime()),
      );

      let count = 0;

      // Добавляем записи небольшими группами
      for (let i = 0; i < missingDays.length; i += 100) {
        const batch = missingDays.slice(i, i + 100);

        const result = await tx.calendarDay.createMany({
          data: batch,
        });

        count += result.count;
      }

      return count;
    }, { timeout: 30000 });

    console.log(
      `Календарь ${year}: добавлено ${inserted} записей.`,
    );
  }
}
