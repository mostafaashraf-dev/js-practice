import { getProducts } from "./api";
import { getTopRated } from "./stats";
import { getCheapInStock } from "./stats";
import { getStockValueByCategory,getFirstLowRated } from "./stats";


try {
  const products = await getProducts();
  const rated= getTopRated(products)
const cheap=getCheapInStock(products)
const stock =getStockValueByCategory(products)
const lowrate=getFirstLowRated(products)
console.log(rated)
console.log(cheap)
console.log(stock)
console.log(lowrate)
} catch (error) {
  console.error("Failed to load products:", error);
}