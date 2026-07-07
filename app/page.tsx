import Link from "next/link";
import RecentItemsPreview from "@/components/items/RecentItemsPreview";
import SafetyNotice from "@/components/notices/SafetyNotice";
import ForbiddenItemsNotice from "@/components/notices/ForbiddenItemsNotice";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-5 py-10">
      <section className="flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-b from-emerald-50 to-amber-50 px-6 py-14 text-center">
        <span className="rounded-full bg-white px-4 py-1 text-xs font-medium text-emerald-700 shadow-sm">
          🌱 버려지는 물건을 줄이는 동네 나눔
        </span>
        <h1 className="text-3xl font-bold text-amber-900 sm:text-4xl">버리지마켓</h1>
        <p className="text-lg font-medium text-emerald-800">버리기 전에, 이웃에게</p>
        <p className="max-w-md text-sm text-zinc-600">
          안 쓰는 물건, 버리지 말고 우리 동네 이웃에게 무료로 나눠주세요. 작은 나눔이 쌓이면
          쓰레기와 탄소배출을 줄이는 큰 힘이 됩니다.
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/items/new"
            className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            물건 나눔 등록하기
          </Link>
          <Link
            href="/items"
            className="rounded-full border border-emerald-200 bg-white px-6 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            나눔 물품 둘러보기
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-zinc-900">최근 등록된 나눔</h2>
        <RecentItemsPreview />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <SafetyNotice />
        <ForbiddenItemsNotice />
      </section>
    </div>
  );
}
