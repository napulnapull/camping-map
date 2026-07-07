import { ITEM_STATUS_LABEL, type ItemStatus } from "@/lib/items";

const STATUS_STYLE: Record<ItemStatus, string> = {
  sharing: "bg-emerald-100 text-emerald-800",
  reserved: "bg-amber-100 text-amber-800",
  done: "bg-zinc-200 text-zinc-600",
};

export default function StatusBadge({ status }: { status: ItemStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[status]}`}
    >
      {ITEM_STATUS_LABEL[status]}
    </span>
  );
}
