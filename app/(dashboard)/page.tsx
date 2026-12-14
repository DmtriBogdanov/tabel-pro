import type {Metadata} from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Главная",
  description:
    "Обзор рабочего времени и основных показателей организации.",
};

export default function HomePage() {
  return (
    <PageHeader
      title="Главная"
      description="Обзор рабочего времени сотрудников"
    />
  );
}
