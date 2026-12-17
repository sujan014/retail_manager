import type { ProductIdList, PurchaseItemType } from './purchaseItem.type';

export interface CreatePurchaseType {
  userId: number;
  products: ProductIdList[];
}

export interface PurchaseType {
  id: number;
  userId: number;
  products: PurchaseItemType[];
}
