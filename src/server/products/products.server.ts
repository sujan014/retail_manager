import { prisma } from '#/db';
import type { CreateProductInput } from '#/lib/types/product.type';

export async function getAllProducts() {
  const products = await prisma.product.findMany();
  return products;
}

export async function getProductsByPage(
  skip: number = 10,
  pageSize: number = 10,
) {
  const products = await prisma.product.findMany({
    skip,
    take: pageSize,
  });
  return products;
}

export async function createProduct(data: CreateProductInput) {
  const productSchema = {
    name: data.name,
    description: data.description,
    brand: data.brand,
    price: data.price,
    quantity: data.quantity,
    imageUrl: data.imageUrl,
    length: data.spec.length,
    width: data.spec.width,
    height: data.spec.height,
    unit: data.spec.unit,
    availability: data.stock.availability,
    shipping_info: data.stock.shipping_info,
    warranty_info: data.stock.warranty_info,
    category: data.category,
  };

  const newProd = await prisma.product.create({
    data: productSchema,
  });
  return newProd;
}
