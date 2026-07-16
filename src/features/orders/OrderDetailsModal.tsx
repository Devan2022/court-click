"use client";

import { Modal, Button, App } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import type { OrderDetails } from "@/types/order";

const ROWS: { key: keyof OrderDetails; label: string }[] = [
  { key: "applicant", label: "APPLICANT" },
  { key: "caseNumber", label: "CASE NUMBER" },
  { key: "caseName", label: "CASE NAME" },
  { key: "cnrNumber", label: "CNR NUMBER" },
  { key: "courtEstablishment", label: "COURT ESTABLISHMENT" },
  { key: "documentType", label: "DOCUMENT TYPE" },
  { key: "orderNumber", label: "ORDER NUMBER" },
  { key: "orderDate", label: "ORDER DATE" },
];

export function OrderDetailsModal({
  open,
  onClose,
  details,
}: {
  open: boolean;
  onClose: () => void;
  details: OrderDetails | null;
}) {
  const { message } = App.useApp();

  if (!details) return null;

  const handleCopy = async () => {
    const text = ROWS.map((r) => `${r.label}: ${details[r.key]}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      message.success("Order details copied");
    } catch {
      message.error("Couldn't copy — copy manually instead");
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={640}
      title={null}
      closeIcon={null}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h2 style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>
          Order Details
        </h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Button icon={<CopyOutlined />} shape="round" onClick={handleCopy}>
            Copy Details
          </Button>
          <Button
            type="text"
            onClick={onClose}
            aria-label="Close"
            style={{ fontSize: 18 }}
          >
            ✕
          </Button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {ROWS.map((row) => (
          <div
            key={row.key}
            style={{ display: "flex", alignItems: "baseline" }}
          >
            <div style={{ width: 220, color: "#8c8c8c", fontSize: 13 }}>
              {row.label}
            </div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>
              {details[row.key]}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
