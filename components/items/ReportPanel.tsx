"use client";

import { useState, type FormEvent } from "react";
import { createReport, REPORT_REASON_LABEL, type ReportReason } from "@/lib/items";

export default function ReportPanel({ itemId }: { itemId: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason>("prohibited_item");
  const [detail, setDetail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      createReport(itemId, { reason, detail: detail.trim() });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "신고 접수에 실패했어요. 잠시 후 다시 시도해주세요.");
    }
  }

  if (submitted) {
    return (
      <p className="text-sm text-zinc-500">
        신고가 접수되었어요. 검토 후 조치할게요.
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-sm font-medium text-rose-600 underline-offset-2 hover:underline"
      >
        신고하기
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50/60 p-4"
    >
      <p className="text-sm font-medium text-rose-900">신고하기</p>
      <select
        value={reason}
        onChange={(event) => setReason(event.target.value as ReportReason)}
        className="rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
      >
        {Object.entries(REPORT_REASON_LABEL).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
      <textarea
        value={detail}
        onChange={(event) => setDetail(event.target.value)}
        placeholder="상황을 간단히 알려주세요. (선택)"
        rows={3}
        maxLength={300}
        className="rounded-xl border border-rose-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
      />
      {error && <p className="text-xs text-rose-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-full bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
        >
          신고 제출
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-full border border-rose-200 px-4 py-2.5 text-sm text-rose-700 hover:bg-rose-100"
        >
          취소
        </button>
      </div>
    </form>
  );
}
