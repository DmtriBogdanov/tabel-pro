
import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Отчёты",
  description:
    "Отчёты и аналитика по рабочему времени сотрудников организации.",
};

export default function ReportsPage() {
  return (
    <PageHeader
      title="Отчёты"
      description="Аналитика и статистика рабочего времени"
    />
  );
}
