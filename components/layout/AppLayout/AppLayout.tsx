
import type { ReactNode } from "react";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

import styles from "./AppLayout.module.css";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({
                                    children,
                                  }: AppLayoutProps) {
  return (
    <div className={styles.layout}>
      <a
        href="#main-content"
        className={styles.skipLink}
      >
        Перейти к содержимому
      </a>

      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>

      <div className={styles.workspace}>
        <header className={styles.header}>
          <Header />
        </header>

        <main
          className={styles.content}
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
