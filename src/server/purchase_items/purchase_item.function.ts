// import type { CreatePurchaseItemType } from '#/lib/types/purchaseItem.type';
// import { createServerFn } from '@tanstack/react-start';
// import { createPurchaseItem } from './purchase_item.server';

// export const createPurchaseItemFn = createServerFn({ method: 'POST' })
//   .validator((purchaseItemData: CreatePurchaseItemType) => purchaseItemData)
//   .handler(async ({ data }) => {
//     try {
//       const new_pur_item = await createPurchaseItem(data);
//       console.log(new_pur_item);
//       return {
//         new_item: new_pur_item,
//         success: true,
//       };
//     } catch {
//       return {
//         message: 'Error adding purchase item to cart',
//         success: false,
//       };
//     }
//   });
