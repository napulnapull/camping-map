import ItemForm from "@/components/items/ItemForm";

export default function NewItemPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-5 py-8">
      <h1 className="mb-1 text-xl font-bold text-zinc-900">나눔 물품 등록</h1>
      <p className="mb-6 text-sm text-zinc-500">
        연락처 등 개인정보는 입력하지 마세요. 신청자와는 나눔 신청 흐름을 통해서만 연결돼요.
      </p>
      <ItemForm />
    </div>
  );
}
