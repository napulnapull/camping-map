import { itemRepository } from "./client";
import type { FreeShareItem, Report } from "./types";

type Listener = () => void;

const listeners = new Set<Listener>();
let itemsCache: FreeShareItem[] | null = null;
let reportsCache: Report[] | null = null;

function emitChange() {
  itemsCache = null;
  reportsCache = null;
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getItemsSnapshot(): FreeShareItem[] {
  if (itemsCache === null) {
    itemsCache = itemRepository.getAll();
  }
  return itemsCache;
}

export function getReportsSnapshot(): Report[] {
  if (reportsCache === null) {
    reportsCache = itemRepository.getAllReports();
  }
  return reportsCache;
}

const EMPTY_ITEMS: FreeShareItem[] = [];
const EMPTY_REPORTS: Report[] = [];

export function getServerItemsSnapshot(): FreeShareItem[] {
  return EMPTY_ITEMS;
}

export function getServerReportsSnapshot(): Report[] {
  return EMPTY_REPORTS;
}

export { emitChange };
