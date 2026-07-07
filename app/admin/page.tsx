"use client";

import {
  CATEGORIES,
  ITEM_STATUS_LABEL,
  REPORT_REASON_LABEL,
  updateReportStatus,
  useItems,
  useReports,
} from "@/lib/items";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ko-KR");
}

export default function AdminPage() {
  const items = useItems();
  const reports = useReports();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-8">
      <div>
        <h1 className="text-xl font-bold text-zinc-900">관리자 검토 화면 (내부용)</h1>
        <p className="mt-1 text-sm text-rose-600">
          공용 비밀번호 하나로 여는 임시 게이트예요. 담당자별 계정/권한 분리는 아직 없으니 실제
          운영 전 정식 관리자 인증으로 교체해야 합니다.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-zinc-800">전체 물품 ({items.length})</h2>
        <div className="overflow-x-auto rounded-2xl border border-zinc-100 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase text-zinc-400">
              <tr>
                <th className="px-4 py-2">제목</th>
                <th className="px-4 py-2">카테고리</th>
                <th className="px-4 py-2">상태</th>
                <th className="px-4 py-2">신청수</th>
                <th className="px-4 py-2">등록일</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-zinc-100">
                  <td className="px-4 py-2">{item.title}</td>
                  <td className="px-4 py-2">{CATEGORIES[item.category].label}</td>
                  <td className="px-4 py-2">{ITEM_STATUS_LABEL[item.status]}</td>
                  <td className="px-4 py-2">{item.requestCount}</td>
                  <td className="px-4 py-2">{formatDate(item.createdAt)}</td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-center text-zinc-400" colSpan={5}>
                    등록된 물품이 없어요.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-zinc-800">신고 내역 ({reports.length})</h2>
        <div className="overflow-x-auto rounded-2xl border border-zinc-100 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-zinc-50 text-xs uppercase text-zinc-400">
              <tr>
                <th className="px-4 py-2">사유</th>
                <th className="px-4 py-2">상세</th>
                <th className="px-4 py-2">상태</th>
                <th className="px-4 py-2">신고일</th>
                <th className="px-4 py-2">조치</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} className="border-t border-zinc-100">
                  <td className="px-4 py-2">{REPORT_REASON_LABEL[report.reason]}</td>
                  <td className="px-4 py-2">{report.detail || "-"}</td>
                  <td className="px-4 py-2">{report.status === "pending" ? "대기" : "검토완료"}</td>
                  <td className="px-4 py-2">{formatDate(report.createdAt)}</td>
                  <td className="px-4 py-2">
                    {report.status === "pending" ? (
                      <button
                        type="button"
                        onClick={() => updateReportStatus(report.id, "reviewed")}
                        className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        검토완료 처리
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
              {reports.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-center text-zinc-400" colSpan={5}>
                    신고 내역이 없어요.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
