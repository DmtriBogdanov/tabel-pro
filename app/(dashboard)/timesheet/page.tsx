import type {Metadata} from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Табель",
  description:
    "Формирование и редактирование табеля учёта рабочего времени.",
};

export default function TimesheetPage() {
  return (
    <PageHeader
      title="Табель"
      description="Учёт рабочего времени сотрудников"
    />
  );
}
