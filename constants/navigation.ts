
import {
  LayoutDashboard,
  Table2,
  Users,
  CalendarClock,
  CalendarMinus,
  ChartColumn,
  Settings,
  type LucideIcon,
} from "lucide-react";

interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navigationItems: NavigationItem[] = [
  {
    label: "Главная",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Табель",
    href: "/timesheet",
    icon: Table2,
  },
  {
    label: "Сотрудники",
    href: "/employees",
    icon: Users,
  },
  {
    label: "Графики работы",
    href: "/schedules",
    icon: CalendarClock,
  },
  {
    label: "Отсутствия",
    href: "/absences",
    icon: CalendarMinus,
  },
  {
    label: "Отчёты",
    href: "/reports",
    icon: ChartColumn,
  },
  {
    label: "Настройки",
    href: "/settings",
    icon: Settings,
  },
];


export function isActiveRoute(
  pathname: string,
  href: string,
): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
}

export function getActiveNavigationItem(
  pathname: string,
): NavigationItem | undefined {
  return navigationItems.find((item) =>
    isActiveRoute(pathname, item.href),
  );
}
