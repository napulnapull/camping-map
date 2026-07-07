import Link from "next/link";
import type { FreeShareItem } from "@/lib/items";
import CategoryIcon from "./CategoryIcon";
import StatusBadge from "./StatusBadge";

export default function ItemCard({ item }: { item: FreeShareItem }) {
  return (
    <Link
      href={`/items/${item.id}`}
      className="flex gap-3 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm transition hover:border-amber-300 hover:shadow-md"
    >
      <CategoryIcon category={item.category} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-semibold text-zinc-900">{item.title}</h3>
          <StatusBadge status={item.status} />
        </div>
        <p className="line-clamp-2 text-sm text-zinc-600">{item.description}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
          <span>{item.neighborhood}</span>
          <span>·</span>
          <span>나눔 신청 {item.requestCount}건</span>
        </div>
      </div>
    </Link>
  );
}
