"use client";

import { Layout } from "antd";

const { Header } = Layout;

export function AppHeader() {
  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        background: "#fff",
        borderBottom: "1px solid #f0f0f0",
        paddingInline: 32,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <span style={{ fontWeight: 700, fontSize: 20, color: "#3F1730" }}>
        Court Click
      </span>
      <span style={{ marginLeft: 12, color: "#8c8c8c", fontSize: 14 }}>
        Clerk Dashboard
      </span>
    </Header>
  );
}
