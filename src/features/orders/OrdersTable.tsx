"use client";

import { useMemo, useState } from "react";
import {
  Table,
  Select,
  Button,
  Popover,
  Tooltip,
  Space,
  App,
} from "antd";
import {
  CopyOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ShareAltOutlined,
  SwapOutlined,
  CalendarOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { MOCK_ORDERS } from "@/lib/mockOrders";
import { MOCK_TAGS } from "@/lib/mockTags";
import type { Order, OrderStatus } from "@/types/order";
import { TagPill } from "./TagPill";
import { StatusPill } from "./StatusPill";
import { CheckboxFilterPanel } from "./CheckboxFilterPanel";
import { TagManagePanel } from "./TagManagePanel";
import { CreateTagModal } from "./CreateTagModal";
import { OrderDetailsModal } from "./OrderDetailsModal";
import { FilterPanel, type FilterState } from "./FilterPanel";

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "order placed", label: "Order Placed" },
  { value: "payment completed", label: "Payment Completed" },
  { value: "processing", label: "Processing" },
  { value: "ready", label: "Ready" },
  { value: "cancelled", label: "Cancelled" },
];

const CLERKS = ["Shabarinath", "Gouri", "Nakul"];

export function OrdersTable() {
  const { message } = App.useApp();

  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [tags, setTags] = useState(MOCK_TAGS);
  const [filters, setFilters] = useState<FilterState>({
    district: null,
    courtEstablishment: null,
    product: null,
  });
  const [tagFilter, setTagFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [detailsOrder, setDetailsOrder] = useState<Order | null>(null);
  const [createTagOpen, setCreateTagOpen] = useState(false);

  const tagById = useMemo(
    () => Object.fromEntries(tags.map((t) => [t.id, t])),
    [tags],
  );

  const filteredOrders = orders.filter((o) => {
    if (filters.courtEstablishment && o.courtComplexName !== filters.courtEstablishment)
      return false;
    if (filters.product && o.productType !== filters.product) return false;
    if (tagFilter.length && !o.tagIds.some((id) => tagFilter.includes(id)))
      return false;
    if (statusFilter.length && !statusFilter.includes(o.status)) return false;
    return true;
  });

  const updateOrder = (id: string, patch: Partial<Order>) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  };

  const removeTagFromOrder = (orderId: string, tagId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, tagIds: o.tagIds.filter((t) => t !== tagId) } : o,
      ),
    );
  };

  const addTagToOrder = (orderId: string, tagId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId && !o.tagIds.includes(tagId)
          ? { ...o, tagIds: [...o.tagIds, tagId] }
          : o,
      ),
    );
  };

  const deleteTag = (tagId: string) => {
    setTags((prev) => prev.filter((t) => t.id !== tagId));
    setOrders((prev) =>
      prev.map((o) => ({ ...o, tagIds: o.tagIds.filter((t) => t !== tagId) })),
    );
  };

  const columns: ColumnsType<Order> = [
    {
      title: "#",
      dataIndex: "serial",
      width: 48,
    },
    {
      title: "USER INFO",
      key: "userInfo",
      width: 220,
      render: (_, order) => (
        <Space direction="vertical" size={4}>
          <div style={{ fontWeight: 700 }}>{order.userName}</div>
          <Space size={6} style={{ color: "#595959" }}>
            {order.userPhone}
            <CopyOutlined
              style={{ cursor: "pointer" }}
              onClick={() => {
                navigator.clipboard.writeText(order.userPhone);
                message.success("Phone number copied");
              }}
            />
          </Space>
          <div style={{ color: "#595959" }}>{order.caseRefNumber}</div>
          <Button
            size="small"
            shape="round"
            icon={<CopyOutlined />}
            onClick={() => message.success("Address copied")}
          >
            Copy Address
          </Button>
        </Space>
      ),
    },
    {
      title: "COURT COMPLEX",
      key: "courtComplex",
      width: 180,
      render: (_, order) => (
        <Space direction="vertical" size={2}>
          <div style={{ fontWeight: 700 }}>{order.courtComplexName}</div>
          <div style={{ color: "#8c8c8c" }}>{order.courtComplexCity}</div>
        </Space>
      ),
    },
    {
      title: "PRODUCTS",
      key: "products",
      width: 200,
      render: (_, order) => (
        <Space direction="vertical" size={2}>
          <div style={{ fontWeight: 700 }}>{order.productLabel}</div>
          {order.productSubLabel && (
            <div style={{ color: "#595959" }}>{order.productSubLabel}</div>
          )}
          <div style={{ fontWeight: 700 }}>
            {order.currency}
            {order.price.toLocaleString()}
          </div>
        </Space>
      ),
    },
    {
      key: "orderDate",
      width: 160,
      title: (
        <Space size={6}>
          ORDER DATE
          <CalendarOutlined />
        </Space>
      ),
      render: (_, order) => (
        <Space direction="vertical" size={2}>
          <div style={{ fontWeight: 700 }}>{order.orderDate}</div>
          <div style={{ color: "#8c8c8c" }}>{order.orderTime}</div>
          {order.daysSincePayment != null && (
            <div style={{ color: "#D6822A" }}>
              <strong>{String(order.daysSincePayment).padStart(2, "0")}</strong>{" "}
              days since payment
            </div>
          )}
        </Space>
      ),
    },
    {
      key: "status",
      width: 190,
      title: (
        <Popover
          trigger="click"
          placement="bottomLeft"
          content={
            <CheckboxFilterPanel
              options={STATUS_OPTIONS.map((s) => ({ value: s.value, label: s.label }))}
              selected={statusFilter}
              onApply={setStatusFilter}
            />
          }
        >
          <Space size={6} style={{ cursor: "pointer" }}>
            STATUS <SwapOutlined rotate={90} />
          </Space>
        </Popover>
      ),
      render: (_, order) => (
        <Space direction="vertical" size={8}>
          <Select
            size="small"
            style={{ width: 160 }}
            placeholder="Update status"
            value={undefined}
            options={STATUS_OPTIONS}
            onChange={(value) => {
              updateOrder(order.id, { status: value });
              message.success(`Status updated to "${value}"`);
            }}
          />
          <StatusPill status={order.status} />
        </Space>
      ),
    },
    {
      title: "ORDER DETAILS/ E-SIGN",
      key: "details",
      width: 140,
      render: (_, order) => (
        <Space direction="vertical" size={8}>
          <Button shape="round" onClick={() => setDetailsOrder(order)}>
            View
          </Button>
          <Button
            shape="round"
            icon={<EyeOutlined />}
            onClick={() => message.info("Opening e-sign flow…")}
          >
            E-sign
          </Button>
        </Space>
      ),
    },
    {
      key: "tags",
      width: 280,
      title: (
        <Popover
          trigger="click"
          placement="bottomLeft"
          content={
            <CheckboxFilterPanel
              options={tags.map((t) => ({
                value: t.id,
                label: <TagPill label={t.label} color={t.color} closable={false} />,
              }))}
              selected={tagFilter}
              onApply={setTagFilter}
              width={300}
            />
          }
        >
          <Space size={6} style={{ cursor: "pointer" }}>
            TAGS / NOTE <SwapOutlined rotate={90} />
          </Space>
        </Popover>
      ),
      render: (_, order) => (
        <Space direction="vertical" size={8} style={{ width: "100%" }}>
          <Space size={8}>
            <Select
              size="small"
              style={{ width: 160 }}
              placeholder="Choose Tag"
              value={undefined}
              options={tags
                .filter((t) => !order.tagIds.includes(t.id))
                .map((t) => ({ value: t.id, label: t.label }))}
              onChange={(tagId: string) => addTagToOrder(order.id, tagId)}
            />
            <Popover
              trigger="click"
              placement="bottomLeft"
              content={
                <TagManagePanel
                  tags={tags}
                  onCreateNew={() => setCreateTagOpen(true)}
                  onDelete={deleteTag}
                />
              }
            >
              <Button
                size="small"
                icon={<EditOutlined />}
                aria-label="Manage tags"
              />
            </Popover>
          </Space>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {order.tagIds.map((tagId) => {
              const tag = tagById[tagId];
              if (!tag) return null;
              return (
                <TagPill
                  key={tagId}
                  label={tag.label}
                  color={tag.color}
                  onClose={() => removeTagFromOrder(order.id, tagId)}
                />
              );
            })}
          </div>
        </Space>
      ),
    },
    {
      key: "clerk",
      width: 140,
      title: (
        <Popover
          trigger="click"
          placement="bottomLeft"
          content={
            <CheckboxFilterPanel
              options={CLERKS.map((c) => ({ value: c, label: c }))}
              selected={[]}
              onApply={() => undefined}
            />
          }
        >
          <Space size={6} style={{ cursor: "pointer" }}>
            CLERK <SwapOutlined rotate={90} />
          </Space>
        </Popover>
      ),
      render: (_, order) => (
        <Space direction="vertical" size={10}>
          {order.clerkName ? (
            <div style={{ fontWeight: 700 }}>{order.clerkName}</div>
          ) : (
            <Popover
              trigger="click"
              placement="bottomLeft"
              content={
                <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 8 }}>
                  {CLERKS.map((clerk) => (
                    <Button
                      key={clerk}
                      type="text"
                      onClick={() => updateOrder(order.id, { clerkName: clerk })}
                    >
                      {clerk}
                    </Button>
                  ))}
                </div>
              }
            >
              <Button type="primary" shape="round" icon={<UserAddOutlined />}>
                Assign
              </Button>
            </Popover>
          )}
          <Space size={10}>
            <Tooltip title="Edit">
              <EditOutlined style={{ cursor: "pointer" }} />
            </Tooltip>
            <Tooltip title="Delete">
              <DeleteOutlined
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setOrders((prev) => prev.filter((o) => o.id !== order.id));
                  message.success("Order deleted");
                }}
              />
            </Tooltip>
            <Tooltip title="Share">
              <ShareAltOutlined
                style={{ cursor: "pointer" }}
                onClick={() => message.info("Share link copied")}
              />
            </Tooltip>
          </Space>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <aside
        style={{
          width: 280,
          flexShrink: 0,
          background: "#fff",
          border: "1px solid #f0f0f0",
          borderRadius: 12,
          padding: 20,
        }}
      >
        <FilterPanel value={filters} onChange={setFilters} />
      </aside>

      <div style={{ flex: 1, minWidth: 0 }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredOrders}
          pagination={false}
          scroll={{ x: 1500 }}
          bordered={false}
        />
      </div>

      <OrderDetailsModal
        open={!!detailsOrder}
        onClose={() => setDetailsOrder(null)}
        details={detailsOrder?.orderDetails ?? null}
      />

      <CreateTagModal
        open={createTagOpen}
        onClose={() => setCreateTagOpen(false)}
        onCreate={(label, color) => {
          setTags((prev) => [
            ...prev,
            { id: `${label.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`, label, color },
          ]);
          message.success("Tag created");
        }}
      />
    </div>
  );
}
