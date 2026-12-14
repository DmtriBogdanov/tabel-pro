
import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Графики работы",
  description:
    "Создание и управление недельными и циклическими рабочими графиками.",
};

export default function SchedulesPage() {
  return (
    <PageHeader
      title="Графики работы"
      description="Создание и настройка рабочих графиков сотрудников"
    />
  );
}
