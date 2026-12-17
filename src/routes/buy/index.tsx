import type {
  CreatePurchaseType,
  PurchaseType,
} from '#/lib/types/purchase.type';
import type { ProductIdList } from '#/lib/types/purchaseItem.type';
import { createPurchaseFn } from '#/server/purchase/purchase.function';
import { createFileRoute } from '@tanstack/react-router';
import { useRef, useState } from 'react';

export const Route = createFileRoute('/buy/')({
  component: RouteBuyComponent,
});

function RouteBuyComponent() {
  const uid = 3;
  const pid = [1, 2, 3, 28, 29];
  let loop = useRef(0);
  let purchaseState = useRef(false);
  const [purchase, setPurchase] = useState<PurchaseType | null>(null);
  const [purchaseItems, setPurchaseItems] = useState<ProductIdList[]>([]);

  const addToCart = async () => {
    const newPurItem = {
      purchasedItemId: pid[loop.current],
    };
    console.log('type of purchasedItemId:', typeof newPurItem.purchasedItemId);
    setPurchaseItems((prev) => [...prev, newPurItem]);
    console.log(`product id:${pid[loop.current]} added to cart.`);
    loop.current = (loop.current + 1) % pid.length;
    purchaseState.current = true;
  };

  const createPurchase = async () => {
    const purchaseData: CreatePurchaseType = {
      userId: uid,
      products: purchaseItems,
    };
    console.log(purchaseData);
    if (purchaseState.current === false) {
      console.info('Select products to purchase first.');
      return;
    }

    const newPurchase = await createPurchaseFn({
      data: purchaseData,
    });
    console.log(newPurchase);
    if (newPurchase.success === true) {
      alert('Purchase OK');
      purchaseState.current = false;
    } else {
      console.error(`Purchase error occurred:\n${newPurchase.message}`);
    }
  };

  return (
    <div>
      Hello "/buy/"!
      <div>current product id: {pid[loop.current]}</div>
      <button
        type="submit"
        className="mt-5 relative w-50 h-10 bg-[#43a8c8] text-white rounded-full flex justify-center items-center cursor-pointer"
        onClick={createPurchase}
      >
        <span className="text-lg">Create Purchase</span>
      </button>
      <button
        type="submit"
        className="mt-5 relative w-50 h-10 bg-[#43a8c8] text-white rounded-full flex justify-center items-center cursor-pointer"
        onClick={addToCart}
      >
        <span className="text-lg">Add to cart</span>
      </button>
    </div>
  );
}
