"use client";

import Link from "next/link";
import { useItems } from "@/lib/items";
import ItemCard from "./ItemCard";

export default function RecentItemsPreview() {
  const items = useItems().slice(0, 3);

  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-amber-200 p-6 text-center text-sm text-zinc-500">
        아직 등록된 나눔 물품이 없어요. 첫 번째 나눔을 시작해보세요!
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
      <Link
        href="/items"
        className="self-center text-sm font-medium text-emerald-700 hover:underline"
      >
        전체 나눔 목록 보기 →
      </Link>
    </div>
  );
}
