import { FORBIDDEN_ITEMS } from "@/lib/items";

export default function ForbiddenItemsNotice() {
  return (
    <section className="rounded-2xl border border-rose-100 bg-rose-50/70 p-5">
      <h2 className="font-semibold text-rose-900">나눔 금지 품목</h2>
      <p className="mt-1 text-sm text-rose-700">
        아래 물품은 안전을 위해 나눔을 제한하고 있어요.
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-rose-800">
        {FORBIDDEN_ITEMS.map((forbidden) => (
          <li key={forbidden} className="flex gap-2">
            <span aria-hidden>·</span>
            <span>{forbidden}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
