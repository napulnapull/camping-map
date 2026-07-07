"use client";

import { useSyncExternalStore } from "react";
import {
  getItemsSnapshot,
  getReportsSnapshot,
  getServerItemsSnapshot,
  getServerReportsSnapshot,
  subscribe,
} from "./store";

export function useItems() {
  return useSyncExternalStore(subscribe, getItemsSnapshot, getServerItemsSnapshot);
}

export function useItem(id: string) {
  return useItems().find((item) => item.id === id);
}

export function useReports() {
  return useSyncExternalStore(subscribe, getReportsSnapshot, getServerReportsSnapshot);
}

function subscribeNoop() {
  return () => {};
}

// 클라이언트에서 hydration이 끝났는지 여부. localStorage 기반 데이터를 읽는 페이지가
// 서버 스냅샷(빈 값) 대신 "아직 확인 중"인지 "정말 없음"인지 구분하는 데 사용한다.
export function useHasHydrated() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}
