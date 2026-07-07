"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  CATEGORIES,
  ITEM_STATUS_LABEL,
  updateItemStatus,
  useHasHydrated,
  useItem,
  type ItemStatus,
} from "@/lib/items";
import CategoryIcon from "@/components/items/CategoryIcon";
import StatusBadge from "@/components/items/StatusBadge";
import ShareRequestPanel from "@/components/items/ShareRequestPanel";
import ReportPanel from "@/components/items/ReportPanel";
import SafetyNotice from "@/components/notices/SafetyNotice";

const STATUS_ORDER: ItemStatus[] = ["sharing", "reserved", "done"];

export default function ItemDetailPage() {
  const params = useParams<{ id: string }>();
  const hasHydrated = useHasHydrated();
  const item = useItem(params.id);
  const [statusError, setStatusError] = useState<string | null>(null);

  if (!hasHydrated) {
    return null;
  }

  if (!item) {
    return (
      <div className="mx-auto w-full max-w-xl px-5 py-16 text-center">
        <p className="text-sm text-zinc-500">물품을 찾을 수 없어요.</p>
        <Link href="/items" className="mt-3 inline-block text-sm text-emerald-700 hover:underline">
          나눔 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const currentItem = item;

  function handleStatusChange(status: ItemStatus) {
    try {
      setStatusError(null);
      updateItemStatus(currentItem.id, status);
    } catch (error) {
      setStatusError(
        error instanceof Error ? error.message : "상태 변경에 실패했어요. 다시 시도해주세요."
      );
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-5 py-8">
      <div className="flex items-start gap-4">
        <CategoryIcon category={item.category} size="lg" />
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-zinc-900">{item.title}</h1>
            <StatusBadge status={item.status} />
          </div>
          <p className="text-sm text-zinc-500">
            {CATEGORIES[item.category].label} · {item.neighborhood} · {item.authorNickname}
          </p>
        </div>
      </div>

      <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-700">
        {item.description}
      </p>

      <div className="flex flex-col gap-2 rounded-2xl border border-zinc-100 bg-white p-4">
        <p className="text-sm font-medium text-zinc-700">거래 상태 변경 (등록자용)</p>
        <div className="flex gap-2">
          {STATUS_ORDER.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => handleStatusChange(status)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                item.status === status
                  ? "bg-amber-900 text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-amber-100"
              }`}
            >
              {ITEM_STATUS_LABEL[status]}
            </button>
          ))}
        </div>
        {statusError && <p className="text-xs text-rose-600">{statusError}</p>}
      </div>

      <ShareRequestPanel itemId={item.id} />

      <SafetyNotice />

      <div className="flex justify-end">
        <ReportPanel itemId={item.id} />
      </div>
    </div>
  );
}
