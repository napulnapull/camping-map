export type ItemStatus = "sharing" | "reserved" | "done";

export const ITEM_STATUS_LABEL: Record<ItemStatus, string> = {
  sharing: "나눔중",
  reserved: "예약중",
  done: "나눔완료",
};

export type CategoryKey =
  | "furniture"
  | "appliance"
  | "kitchen"
  | "clothing"
  | "book"
  | "kids"
  | "plant"
  | "etc";

export const CATEGORIES: Record<CategoryKey, { label: string; icon: string }> = {
  furniture: { label: "가구", icon: "🪑" },
  appliance: { label: "가전", icon: "🔌" },
  kitchen: { label: "주방용품", icon: "🍳" },
  clothing: { label: "의류", icon: "👕" },
  book: { label: "도서", icon: "📚" },
  kids: { label: "유아/키즈", icon: "🧸" },
  plant: { label: "식물", icon: "🌱" },
  etc: { label: "기타", icon: "📦" },
};

export const FORBIDDEN_ITEMS: string[] = [
  "의약품",
  "술/담배",
  "무기류",
  "위험 화학물질",
  "리콜 제품",
  "개인정보가 남아 있는 전자기기",
  "불법 복제품",
  "위생상 문제가 큰 물품",
  "식품류 (초기에는 제한 또는 주의 필요)",
];

export interface FreeShareItem {
  id: string;
  title: string;
  description: string;
  category: CategoryKey;
  neighborhood: string;
  status: ItemStatus;
  authorNickname: string;
  createdAt: string;
  requestCount: number;
}

export interface NewItemInput {
  title: string;
  description: string;
  category: CategoryKey;
  neighborhood: string;
  authorNickname: string;
}

export interface ShareRequest {
  id: string;
  itemId: string;
  requesterNickname: string;
  message: string;
  createdAt: string;
}

export interface NewShareRequestInput {
  requesterNickname: string;
  message: string;
}

export type ReportReason =
  | "no_show"
  | "resale"
  | "prohibited_item"
  | "personal_info_exposed"
  | "other";

export const REPORT_REASON_LABEL: Record<ReportReason, string> = {
  no_show: "노쇼(약속 불이행)",
  resale: "되팔이 의심",
  prohibited_item: "금지 품목",
  personal_info_exposed: "개인정보 노출",
  other: "기타",
};

export interface Report {
  id: string;
  itemId: string;
  reason: ReportReason;
  detail: string;
  createdAt: string;
  status: "pending" | "reviewed";
}

export interface NewReportInput {
  reason: ReportReason;
  detail: string;
}
