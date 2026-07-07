"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CATEGORIES, createItem, type CategoryKey } from "@/lib/items";
import ForbiddenItemsNotice from "@/components/notices/ForbiddenItemsNotice";

export default function ItemForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<CategoryKey>("etc");
  const [neighborhood, setNeighborhood] = useState("");
  const [authorNickname, setAuthorNickname] = useState("");
  const [agreedForbidden, setAgreedForbidden] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !description.trim() || !neighborhood.trim() || !authorNickname.trim()) {
      setError("모든 항목을 입력해주세요.");
      return;
    }
    if (!agreedForbidden) {
      setError("금지 품목이 아님을 확인해주세요.");
      return;
    }

    try {
      const item = createItem({
        title: title.trim(),
        description: description.trim(),
        category,
        neighborhood: neighborhood.trim(),
        authorNickname: authorNickname.trim(),
      });
      router.push(`/items/${item.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "등록에 실패했어요. 잠시 후 다시 시도해주세요.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="text-sm font-medium text-zinc-700">
          제목
        </label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="예: 사용감 적은 원목 책상 나눔합니다"
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
          maxLength={60}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="description" className="text-sm font-medium text-zinc-700">
          설명
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="물건 상태, 나눔 방법 등을 자유롭게 적어주세요."
          rows={4}
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
          maxLength={500}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="category" className="text-sm font-medium text-zinc-700">
          카테고리
        </label>
        <select
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value as CategoryKey)}
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
        >
          {Object.entries(CATEGORIES).map(([key, value]) => (
            <option key={key} value={key}>
              {value.icon} {value.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="neighborhood" className="text-sm font-medium text-zinc-700">
          동네 (동 단위)
        </label>
        <input
          id="neighborhood"
          value={neighborhood}
          onChange={(event) => setNeighborhood(event.target.value)}
          placeholder="예: 역삼동"
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
          maxLength={20}
        />
        <p className="text-xs text-zinc-400">
          상세 주소는 노출되지 않아요. 동 단위로만 입력해주세요.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="authorNickname" className="text-sm font-medium text-zinc-700">
          닉네임
        </label>
        <input
          id="authorNickname"
          value={authorNickname}
          onChange={(event) => setAuthorNickname(event.target.value)}
          placeholder="상대방에게 보여질 닉네임 (연락처 대신 사용)"
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-400"
          maxLength={20}
        />
      </div>

      <ForbiddenItemsNotice />

      <label className="flex items-start gap-2 text-sm text-zinc-700">
        <input
          type="checkbox"
          checked={agreedForbidden}
          onChange={(event) => setAgreedForbidden(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
        />
        <span>등록하는 물품이 금지 품목에 해당하지 않음을 확인했습니다.</span>
      </label>

      {error && <p className="text-sm text-rose-600">{error}</p>}

      <button
        type="submit"
        className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        나눔 등록하기
      </button>
    </form>
  );
}
