import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-amber-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-lg font-bold text-amber-900">버리지마켓</span>
          <span className="text-xs text-emerald-700">버리기 전에, 이웃에게</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-zinc-600">
          <Link href="/items" className="hover:text-amber-800">
            나눔목록
          </Link>
          <Link
            href="/items/new"
            className="rounded-full bg-emerald-600 px-4 py-1.5 text-white hover:bg-emerald-700"
          >
            물품 등록
          </Link>
        </nav>
      </div>
    </header>
  );
}
