"use client";

import Link from "next/link";
import { useState } from "react";
import { ITEM_STATUS_LABEL, useItems, type ItemStatus } from "@/lib/items";
import ItemCard from "@/components/items/ItemCard";

const FILTERS: { key: ItemStatus | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "sharing", label: ITEM_STATUS_LABEL.sharing },
  { key: "reserved", label: ITEM_STATUS_LABEL.reserved },
  { key: "done", label: ITEM_STATUS_LABEL.done },
];

export default function ItemsPage() {
  const items = useItems();
  const [filter, setFilter] = useState<ItemStatus | "all">("all");

  const filtered = items.filter((item) => filter === "all" || item.status === filter);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-5 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-zinc-900">무료나눔 물품</h1>
        <Link
          href="/items/new"
          className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          물품 등록
        </Link>
      </div>

      <div className="flex gap-2">
        {FILTERS.map((option) => (
          <button
            key={option.key}
            type="button"
            onClick={() => setFilter(option.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              filter === option.key
                ? "bg-amber-900 text-white"
                : "bg-white text-zinc-600 hover:bg-amber-100"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-amber-200 p-8 text-center text-sm text-zinc-500">
          해당 상태의 나눔 물품이 없어요.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
