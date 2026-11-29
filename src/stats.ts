import type { Product } from "./type";

export function getCheapInStock(products :Product[]):Product []{
    return products.filter((item)=>item.price<20 && item.stock>0)


}
export function getStockValueByCategory (products : Product[]): Record<string,number>{

     return products.reduce((acc,item)=>{
        acc[item.category]=(acc[item.category]||0)+item.price*item.stock
        return acc
    },{} as Record<string,number>)

}

export function getTopRated(products : Product[]): Product{

    return products.reduce((acc,item)=>acc.rating>item.rating ?acc:item)
}

export function getFirstLowRated(products: Product[]): Product | undefined {
  for (const product of products) {
    if(product.rating<4){
        return product
    break;
    }
  }
  return undefined;
}
