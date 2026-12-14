
import type {
  ButtonVariant,
  ButtonSize,
} from "@/components/ui/Button";

import type {
  BadgeVariant,
} from "@/components/ui/Badge";

export const buttonVariants: ButtonVariant[] = [
  "primary",
  "secondary",
  "outline",
  "danger",
  "ghost",
];

export const buttonSizes: ButtonSize[] = [
  "sm",
  "md",
  "lg",
];

export const badgeVariants: BadgeVariant[] = [
  "neutral",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
];

export const colors = [
  {
    name: "Accent",
    variable: "--layout-accent",
  },
  {
    name: "Accent Hover",
    variable: "--layout-accent-hover",
  },
  {
    name: "Accent Light",
    variable: "--layout-accent-light",
  },
  {
    name: "Sidebar",
    variable: "--layout-sidebar-background",
  },
  {
    name: "Background",
    variable: "--layout-background",
  },
  {
    name: "Surface",
    variable: "--layout-surface",
  },
  {
    name: "Text",
    variable: "--layout-text",
  },
  {
    name: "Text Secondary",
    variable: "--layout-text-secondary",
  },
  {
    name: "Border",
    variable: "--layout-border",
  },
];

export const departmentOptions = [
  {
    value: "1",
    label: "Администрация",
  },
  {
    value: "2",
    label: "Отдел продаж",
  },
  {
    value: "3",
    label: "Бухгалтерия",
  },
  {
    value: "4",
    label: "Производственный отдел",
  },
];

export interface DemoEmployee {
  id: number;
  personnelNumber: string;
  fullName: string;
  position: string;
  isArchived: boolean;
}

export const employees: DemoEmployee[] = [
  {
    id: 1,
    personnelNumber: "ДЕМО-001",
    fullName: "Иванов Иван Иванович",
    position: "Менеджер",
    isArchived: false,
  },
  {
    id: 2,
    personnelNumber: "ДЕМО-002",
    fullName: "Петров Александр Сергеевич",
    position: "Оператор",
    isArchived: false,
  },
  {
    id: 3,
    personnelNumber: "ДЕМО-003",
    fullName: "Сидорова Мария Викторовна",
    position: "Бухгалтер",
    isArchived: false,
  },
  {
    id: 4,
    personnelNumber: "ДЕМО-004",
    fullName: "Смирнов Дмитрий Андреевич",
    position: "Инженер",
    isArchived: true,
  },
  {
    id: 5,
    personnelNumber: "ДЕМО-005",
    fullName: "Кузнецова Анна Олеговна",
    position: "Специалист",
    isArchived: false,
  },
  {
    id: 6,
    personnelNumber: "ДЕМО-006",
    fullName: "Попов Алексей Викторович",
    position: "Охранник",
    isArchived: false,
  },
];
