"use client";

import { Tag as AntTag } from "antd";
import { CloseOutlined } from "@ant-design/icons";

export function TagPill({
  label,
  color,
  onClose,
  closable = true,
}: {
  label: string;
  color: string;
  onClose?: () => void;
  closable?: boolean;
}) {
  return (
    <AntTag
      closable={closable}
      onClose={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      closeIcon={<CloseOutlined style={{ fontSize: 10, color: "#fff" }} />}
      style={{
        background: color,
        color: "#fff",
        border: "none",
        borderRadius: 14,
        padding: "3px 10px",
        fontSize: 13,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        marginInlineEnd: 0,
      }}
    >
      {label}
    </AntTag>
  );
}
