"use client";

import { Button } from "antd";
import { EditOutlined, DeleteOutlined, TagOutlined } from "@ant-design/icons";
import { TagPill } from "./TagPill";
import type { OrderTag } from "@/types/order";

export function TagManagePanel({
  tags,
  onCreateNew,
  onDelete,
}: {
  tags: OrderTag[];
  onCreateNew: () => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div
      style={{
        width: 300,
        background: "#fff",
        borderRadius: 12,
        padding: 16,
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      }}
    >
      <Button
        icon={<TagOutlined />}
        shape="round"
        block
        onClick={onCreateNew}
        style={{ marginBottom: 16 }}
      >
        Create New Tag
      </Button>

      <div
        style={{
          borderTop: "1px solid #f0f0f0",
          paddingTop: 12,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          maxHeight: 360,
          overflowY: "auto",
        }}
      >
        {tags.map((tag) => (
          <div
            key={tag.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <TagPill label={tag.label} color={tag.color} closable={false} />
            <div style={{ display: "flex", gap: 8 }}>
              <Button
                type="text"
                size="small"
                icon={<EditOutlined />}
                aria-label={`Edit ${tag.label}`}
              />
              <Button
                type="text"
                size="small"
                icon={<DeleteOutlined />}
                aria-label={`Delete ${tag.label}`}
                onClick={() => onDelete(tag.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
