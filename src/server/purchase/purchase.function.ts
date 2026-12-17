import type {
  CreatePurchaseType,
  PurchaseType,
} from '#/lib/types/purchase.type';
import { createServerFn } from '@tanstack/react-start';
import { createPurchase } from './purchase.server';

export const createPurchaseFn = createServerFn({ method: 'POST' })
  .validator((purchaseData: CreatePurchaseType) => purchaseData)
  .handler(async ({ data }) => {
    try {
      const newPurchase = await createPurchase(data);
      console.table(newPurchase);
      return {
        data: newPurchase,
        success: true,
      };
    } catch (error) {
      return {
        message: error instanceof Error ? error.message : 'Unknown error',
        success: false,
      };
    }
  });
