import { userProfile, productDetail, productList, productReview } from "./router";  

const userUrl = userProfile({ id: '123' });
console.log(userUrl); // '/users/123'

const productUrl = productDetail({ id: '456' });
console.log(productUrl); // '/products/456'

const productListUrl = productList();
console.log(productListUrl); // '/products'

const reviewUrl = productReview({ id: '456', reviewId: '789' });
console.log(reviewUrl); // '/products/456/review/789'