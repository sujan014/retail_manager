import { prisma } from '#/db';
import type { CreatePurchaseType } from '#/lib/types/purchase.type';

export async function createPurchase(purchaseData: CreatePurchaseType) {
  const newPurchase = await prisma.purchase.create({
    data: {
      user: {
        connect: {
          id: purchaseData.userId,
        },
      },
      products: {
        create: purchaseData.products.map((item) => ({
          product: {
            connect: {
              pid: item.purchasedItemId,
            },
          },
        })),
      },
    },
    include: {
      user: true,
      products: {
        include: {
          product: true,
        },
      },
    },
  });
  return newPurchase;
}

// export async function createPurchase(purchaseData: CreatePurchaseType) {
//   console.log('Creating new Purchase');
//   const purc = await db.orm.public.Purchase.create({
//     userId: purchaseData.userId,
//     products: (p) => p.create(purchaseData.products),
//   });
//   console.log('New Purchase:', purc);
//   return purc;
// }

// export async function createPurchase(purchaseData: CreatePurchaseType) {
//   return await db.orm.public.Purchase.create({
//     data: purchaseData,
//     include: {
//       products: true,
//     },
//   });
// }
