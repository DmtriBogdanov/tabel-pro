
import type { Metadata } from "next";

import UIKit from "./UIKit";

export const metadata: Metadata = {
  title: "UI Kit",
  description: "Библиотека компонентов приложения Табель PRO.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UIKitPage() {
  return <UIKit />;
}
