export interface CreatePurchaseItemType {
  purchaseId: number;
  purchasedItemId: number;
}
export interface PurchaseItemType extends CreatePurchaseItemType {
  id: number;
  purchasedDate: string;
}

export interface ProductIdList {
  purchasedItemId: number;
}
