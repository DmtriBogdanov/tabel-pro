
import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Настройки",
  description:
    "Настройки организации, справочников и производственного календаря.",
};

export default function SettingsPage() {
  return (
    <PageHeader
      title="Настройки"
      description="Управление параметрами приложения и справочниками"
    />
  );
}
