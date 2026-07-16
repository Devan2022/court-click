"use client";

import { Typography } from "antd";
import { AppShell } from "@/components/layout/AppShell";
import { OrdersTable } from "@/features/orders/OrdersTable";

const { Title } = Typography;

export default function DashboardPage() {
  return (
    <AppShell>
      <Title level={3} style={{ marginBottom: 20 }}>
        Orders
      </Title>
      <OrdersTable />
    </AppShell>
  );
}
