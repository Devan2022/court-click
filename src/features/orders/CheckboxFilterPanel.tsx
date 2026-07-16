"use client";

import { useState } from "react";
import { Checkbox, Button, Space } from "antd";

export interface FilterOption {
  value: string;
  label: React.ReactNode;
}

export function CheckboxFilterPanel({
  options,
  selected,
  onApply,
  width = 260,
}: {
  options: FilterOption[];
  selected: string[];
  onApply: (values: string[]) => void;
  width?: number;
}) {
  const [draft, setDraft] = useState<string[]>(selected);

  const toggle = (value: string, checked: boolean) => {
    setDraft((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value),
    );
  };

  return (
    <div
      style={{
        width,
        background: "#fff",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      }}
    >
      <Space direction="vertical" size={16} style={{ width: "100%" }}>
        {options.map((opt) => (
          <Checkbox
            key={opt.value}
            checked={draft.includes(opt.value)}
            onChange={(e) => toggle(opt.value, e.target.checked)}
          >
            {opt.label}
          </Checkbox>
        ))}
      </Space>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 8,
          marginTop: 24,
        }}
      >
        <Button
          shape="round"
          onClick={() => {
            setDraft([]);
            onApply([]);
          }}
        >
          Reset Filter
        </Button>
        <Button type="primary" shape="round" onClick={() => onApply(draft)}>
          Apply
        </Button>
      </div>
    </div>
  );
}
