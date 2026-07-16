"use client";

import { Layout, Typography } from "antd";

const { Footer } = Layout;
const { Text } = Typography;

export function AppFooter() {
  return (
    <Footer style={{ textAlign: "center", background: "#fafafa" }}>
      <Text type="secondary">
        © {new Date().getFullYear()} Court Click. All rights reserved.
      </Text>
    </Footer>
  );
}
