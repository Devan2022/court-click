"use client";

import { Select } from "antd";
import { DISTRICTS, COURT_ESTABLISHMENTS } from "@/lib/mockOrders";

export interface FilterState {
  district: string | null;
  courtEstablishment: string | null;
  product: string | null;
}

export function FilterPanel({
  value,
  onChange,
}: {
  value: FilterState;
  onChange: (next: FilterState) => void;
}) {
  const establishmentOptions = value.district
    ? COURT_ESTABLISHMENTS[value.district] ?? []
    : Object.values(COURT_ESTABLISHMENTS).flat();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <div style={{ marginBottom: 8, color: "#595959", fontWeight: 500 }}>
          District
        </div>
        <Select
          allowClear
          style={{ width: "100%" }}
          size="large"
          placeholder="Choose District"
          value={value.district ?? undefined}
          options={DISTRICTS.map((d) => ({ label: d, value: d }))}
          onChange={(district) =>
            onChange({ ...value, district: district ?? null, courtEstablishment: null })
          }
        />
      </div>

      <div>
        <div style={{ marginBottom: 8, color: "#595959", fontWeight: 500 }}>
          Court Establishment
        </div>
        <Select
          allowClear
          style={{ width: "100%" }}
          size="large"
          placeholder="Choose Court Establishment"
          value={value.courtEstablishment ?? undefined}
          options={establishmentOptions.map((e) => ({ label: e, value: e }))}
          onChange={(courtEstablishment) =>
            onChange({ ...value, courtEstablishment: courtEstablishment ?? null })
          }
        />
      </div>

      <div>
        <div style={{ marginBottom: 8, color: "#595959", fontWeight: 500 }}>
          Product
        </div>
        <Select
          style={{ width: "100%" }}
          size="large"
          value={value.product ?? "All"}
          options={[
            { label: "All", value: "All" },
            { label: "Judgement", value: "Judgement" },
            { label: "Interim Order", value: "Interim Order" },
            { label: "Other", value: "Other" },
          ]}
          onChange={(product) =>
            onChange({ ...value, product: product === "All" ? null : product })
          }
        />
      </div>
    </div>
  );
}
