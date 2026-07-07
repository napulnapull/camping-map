import type { ItemRepository } from "./repository";
import type {
  FreeShareItem,
  ItemStatus,
  NewItemInput,
  NewReportInput,
  NewShareRequestInput,
  Report,
  ShareRequest,
} from "./types";

const ITEMS_KEY = "beoriji:items";
const REQUESTS_KEY = "beoriji:requests";
const REPORTS_KEY = "beoriji:reports";

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readList<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, value: T[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error(
      "저장 공간이 가득 찼거나 브라우저 저장이 제한되어 있어요. 시크릿 모드가 아닌지 확인해주세요."
    );
  }
}

export class LocalStorageItemRepository implements ItemRepository {
  getAll(): FreeShareItem[] {
    return readList<FreeShareItem>(ITEMS_KEY).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getById(id: string): FreeShareItem | undefined {
    return readList<FreeShareItem>(ITEMS_KEY).find((item) => item.id === id);
  }

  create(input: NewItemInput): FreeShareItem {
    const item: FreeShareItem = {
      id: createId(),
      title: input.title,
      description: input.description,
      category: input.category,
      neighborhood: input.neighborhood,
      authorNickname: input.authorNickname,
      status: "sharing",
      createdAt: new Date().toISOString(),
      requestCount: 0,
    };
    const items = readList<FreeShareItem>(ITEMS_KEY);
    items.push(item);
    writeList(ITEMS_KEY, items);
    return item;
  }

  updateStatus(id: string, status: ItemStatus): void {
    const items = readList<FreeShareItem>(ITEMS_KEY);
    const next = items.map((item) => (item.id === id ? { ...item, status } : item));
    writeList(ITEMS_KEY, next);
  }

  createRequest(itemId: string, input: NewShareRequestInput): ShareRequest {
    const request: ShareRequest = {
      id: createId(),
      itemId,
      requesterNickname: input.requesterNickname,
      message: input.message,
      createdAt: new Date().toISOString(),
    };
    const requests = readList<ShareRequest>(REQUESTS_KEY);
    requests.push(request);
    writeList(REQUESTS_KEY, requests);

    const items = readList<FreeShareItem>(ITEMS_KEY);
    const next = items.map((item) =>
      item.id === itemId ? { ...item, requestCount: item.requestCount + 1 } : item
    );
    writeList(ITEMS_KEY, next);

    return request;
  }

  getRequestsByItem(itemId: string): ShareRequest[] {
    return readList<ShareRequest>(REQUESTS_KEY)
      .filter((request) => request.itemId === itemId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  createReport(itemId: string, input: NewReportInput): Report {
    const report: Report = {
      id: createId(),
      itemId,
      reason: input.reason,
      detail: input.detail,
      createdAt: new Date().toISOString(),
      status: "pending",
    };
    const reports = readList<Report>(REPORTS_KEY);
    reports.push(report);
    writeList(REPORTS_KEY, reports);
    return report;
  }

  getAllReports(): Report[] {
    return readList<Report>(REPORTS_KEY).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  updateReportStatus(id: string, status: Report["status"]): void {
    const reports = readList<Report>(REPORTS_KEY);
    const next = reports.map((report) => (report.id === id ? { ...report, status } : report));
    writeList(REPORTS_KEY, next);
  }
}
