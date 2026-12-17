import type { ProductType } from '#/lib/types/product.type';
import { getProductByPageFn } from '#/server/products/products.function';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BrowseProducts() {
  const [productList, setProductList] = useState<ProductType[]>();
  const [page, setPage] = useState<number>(1);
  const [error_msg, setError_msg] = useState<string>('');

  useEffect(() => {
    nextPageProducts();
    console.log('page:', page);
  }, [page]);

  const nextPageProducts = async () => {
    try {
      setError_msg('');
      const prods = await getProductByPageFn({ data: { page } });
      //console.log(prods);
      if (prods.length) {
        setProductList(prods);
      }
    } catch (error) {
      setError_msg(
        error instanceof Error
          ? error.message
          : 'Error encountered when fetching requested products.',
      );
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };
  const nextPage = () => {
    setPage((prev) => prev + 1);
  };
  return (
    <div className="my-2 mx-1 border rounded-xl">
      {productList?.map((product, index) => (
        <div key={product.pid} className="my-2 border ">
          <p>{product.brand}</p>
          <p>{product.category}</p>
          {/* <p>{product.createdAt}</p> */}
          {/* Error due to product.createdAt, look at this */}
          <p>{product.description}</p>
          <p>{product.imageUrl}</p>
          <p>{product.name}</p>
          <p>{product.price}</p>
          <p>{product.stock.availability}</p>
          <p>{product.stock.shipping_info}</p>
          <p>{product.stock.warranty_info}</p>
          <p>
            {product.spec.height} {product.spec.unit}
          </p>
          <p>
            {product.spec.width} {product.spec.unit}
          </p>
          <p>
            {product.spec.length} {product.spec.unit}
          </p>
        </div>
      ))}
      <div>
        <button
          className="w-12 h-12 rounded-2xl border border-white cursor-pointer hover:bg-[#555555] px-2"
          onClick={prevPage}
        >
          <ChevronLeft />
        </button>
        <button
          className="w-12 h-12 rounded-2xl border border-white cursor-pointer hover:bg-[#555555] px-2"
          onClick={nextPage}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
