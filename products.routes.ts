// Domaine : Products
import { defineRoute } from './route-helper';

export const productList = defineRoute(() => '/products');
export const productDetail = defineRoute<{ id: string }>((params) => `/products/${params.id}`);
export const unusedProduct = defineRoute(() => '/products/archived');
export const productReview = defineRoute<{ id: string, reviewId: string }>((params) => `/products/${params.id}/review/${params.reviewId}`);
