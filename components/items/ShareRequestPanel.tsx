"use client";

import { useState, type FormEvent } from "react";
import { createShareRequest } from "@/lib/items";

export default function ShareRequestPanel({ itemId }: { itemId: string }) {
  const [open, setOpen] = useState(false);
  const [nickname, setNickname] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nickname.trim()) return;

    try {
      createShareRequest(itemId, {
        requesterNickname: nickname.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "신청에 실패했어요. 잠시 후 다시 시도해주세요.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
        나눔 신청이 접수되었어요. (프로토타입 단계로 신청 내역은 이 브라우저에만 저장돼요.)
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        나눔 신청하기
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4"
    >
      <p className="text-sm font-medium text-emerald-900">나눔 신청</p>
      <input
        value={nickname}
        onChange={(event) => setNickname(event.target.value)}
        placeholder="내 닉네임"
        maxLength={20}
        className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
      />
      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="전달하고 싶은 말을 남겨주세요. (선택)"
        rows={3}
        maxLength={200}
        className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
      />
      <p className="text-xs text-emerald-700">
        연락처는 주고받지 않아요. 채팅 기능은 준비 중이며, 등록자가 직접 확인 후 연락드려요.
      </p>
      {error && <p className="text-xs text-rose-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          신청 보내기
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-full border border-emerald-200 px-4 py-2.5 text-sm text-emerald-700 hover:bg-emerald-100"
        >
          취소
        </button>
      </div>
    </form>
  );
}
