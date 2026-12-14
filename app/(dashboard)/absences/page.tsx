
import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Отсутствия",
  description:
    "Регистрация отпусков, больничных и других отсутствий сотрудников.",
};

export default function AbsencesPage() {
  return (
    <PageHeader
      title="Отсутствия"
      description="Управление отпусками, больничными и другими отсутствиями"
    />
  );
}
