import { LocalStorageItemRepository } from "./localStorageRepository";
import type { ItemRepository } from "./repository";

// 추후 Supabase/Firebase로 전환할 때 이 한 줄만 교체하면 됩니다.
export const itemRepository: ItemRepository = new LocalStorageItemRepository();
