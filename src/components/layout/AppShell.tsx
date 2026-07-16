"use client";

import { Layout } from "antd";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";

const { Content } = Layout;

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AppHeader />
      <Content style={{ padding: "24px 24px", flex: 1, background: "#FAFAFA" }}>
        <div style={{ maxWidth: 1800, margin: "0 auto" }}>{children}</div>
      </Content>
      <AppFooter />
    </Layout>
  );
}
