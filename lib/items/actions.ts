import { itemRepository } from "./client";
import { emitChange } from "./store";
import type {
  FreeShareItem,
  ItemStatus,
  NewItemInput,
  NewReportInput,
  NewShareRequestInput,
  Report,
  ShareRequest,
} from "./types";

export function createItem(input: NewItemInput): FreeShareItem {
  const item = itemRepository.create(input);
  emitChange();
  return item;
}

export function updateItemStatus(id: string, status: ItemStatus): void {
  itemRepository.updateStatus(id, status);
  emitChange();
}

export function createShareRequest(
  itemId: string,
  input: NewShareRequestInput
): ShareRequest {
  const request = itemRepository.createRequest(itemId, input);
  emitChange();
  return request;
}

export function createReport(itemId: string, input: NewReportInput): Report {
  const report = itemRepository.createReport(itemId, input);
  emitChange();
  return report;
}

export function updateReportStatus(id: string, status: Report["status"]): void {
  itemRepository.updateReportStatus(id, status);
  emitChange();
}
