
import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Сотрудники",
  description:
    "Управление сотрудниками, должностями и трудовыми условиями.",
};

export default function EmployeesPage() {
  return (
    <PageHeader
      title="Сотрудники"
      description="Управление сотрудниками организации"
    />
  );
}
