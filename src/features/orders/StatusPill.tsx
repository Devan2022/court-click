import type { OrderStatus } from "@/types/order";

const STATUS_STYLES: Record<OrderStatus, { color: string; label: string }> = {
  cancelled: { color: "#D64545", label: "cancelled" },
  "order placed": { color: "#3C9F5B", label: "order placed" },
  "payment completed": { color: "#D6A419", label: "payment completed" },
  processing: { color: "#5D7C99", label: "processing" },
  ready: { color: "#3C9F5B", label: "ready" },
};

export function StatusPill({ status }: { status: OrderStatus }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      style={{
        display: "inline-block",
        border: `1px solid ${style.color}`,
        color: style.color,
        borderRadius: 20,
        padding: "3px 14px",
        fontSize: 13,
        fontWeight: 500,
      }}
    >
      {style.label}
    </span>
  );
}
