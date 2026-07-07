import { CATEGORIES, type CategoryKey } from "@/lib/items";

export default function CategoryIcon({
  category,
  size = "md",
}: {
  category: CategoryKey;
  size?: "md" | "lg";
}) {
  const { icon, label } = CATEGORIES[category];
  const dimension = size === "lg" ? "h-16 w-16 text-3xl" : "h-11 w-11 text-xl";

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-amber-50 ${dimension}`}
    >
      {icon}
    </span>
  );
}
