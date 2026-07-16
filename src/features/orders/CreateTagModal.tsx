"use client";

import { useState } from "react";
import { Modal, Input, Button } from "antd";
import { TagPill } from "./TagPill";
import { TAG_COLORS } from "@/lib/tagColors";

export function CreateTagModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (label: string, color: string) => void;
}) {
  const [name, setName] = useState("");
  const [color, setColor] = useState<string | null>(null);

  const handleClose = () => {
    setName("");
    setColor(null);
    onClose();
  };

  const canSubmit = name.trim().length > 0 && !!color;

  return (
    <Modal open={open} onCancel={handleClose} footer={null} width={520}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
        Support Tags
      </h2>
      <p style={{ color: "#8c8c8c", marginTop: 0, marginBottom: 24 }}>
        Create new tags here
      </p>

      <div style={{ marginBottom: 20 }}>
        <div style={{ marginBottom: 8, color: "#595959" }}>New Tag Name</div>
        <Input
          size="large"
          placeholder="Enter Tag Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 10, color: "#595959" }}>
          Choose Tag Color
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {TAG_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              aria-label={`Choose color ${c}`}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: c,
                cursor: "pointer",
                border:
                  color === c ? "2px solid #262626" : "2px solid transparent",
                outlineOffset: 2,
              }}
            />
          ))}
        </div>
      </div>

      {(name || color) && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ marginBottom: 10, color: "#595959" }}>Preview</div>
          <TagPill
            label={name || "Tag Name"}
            color={color ?? "#A6A6A6"}
            closable={false}
          />
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
        <Button shape="round" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          type="primary"
          shape="round"
          disabled={!canSubmit}
          onClick={() => {
            if (!canSubmit || !color) return;
            onCreate(name.trim(), color);
            handleClose();
          }}
        >
          Add Tag
        </Button>
      </div>
    </Modal>
  );
}
