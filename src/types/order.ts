export type ProductType = "Judgement" | "Interim Order" | "Other";

export type OrderStatus =
  | "order placed"
  | "payment completed"
  | "processing"
  | "ready"
  | "cancelled";

export interface OrderTag {
  id: string;
  label: string;
  color: string; // one of TAG_COLORS in lib/tagColors.ts
}

export interface Order {
  id: string;
  serial: number;
  userName: string;
  userPhone: string;
  caseRefNumber: string; // e.g. OP/000251/2026
  courtComplexName: string;
  courtComplexCity: string;
  productType: ProductType;
  productLabel: string; // e.g. "Judgement #584854" / "Interim Order #487565"
  productSubLabel?: string; // e.g. "Joint Petition Filed Under Section 13 B" for "Other"
  price: number;
  currency: "₹" | "$";
  orderDate: string; // display date e.g. "7 Feb 2026"
  orderTime: string; // display time e.g. "12:57 PM"
  daysSincePayment?: number;
  status: OrderStatus;
  tagIds: string[];
  clerkName?: string; // undefined => show "Assign" button
  orderDetails: OrderDetails;
}

export interface OrderDetails {
  applicant: string;
  caseNumber: string;
  caseName: string; // "A vs B"
  cnrNumber: string;
  courtEstablishment: string;
  documentType: string;
  orderNumber: string;
  orderDate: string;
}
