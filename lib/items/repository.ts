import type {
  FreeShareItem,
  ItemStatus,
  NewItemInput,
  NewReportInput,
  NewShareRequestInput,
  Report,
  ShareRequest,
} from "./types";

export interface ItemRepository {
  getAll(): FreeShareItem[];
  getById(id: string): FreeShareItem | undefined;
  create(input: NewItemInput): FreeShareItem;
  updateStatus(id: string, status: ItemStatus): void;
  createRequest(itemId: string, input: NewShareRequestInput): ShareRequest;
  getRequestsByItem(itemId: string): ShareRequest[];
  createReport(itemId: string, input: NewReportInput): Report;
  getAllReports(): Report[];
  updateReportStatus(id: string, status: Report["status"]): void;
}
