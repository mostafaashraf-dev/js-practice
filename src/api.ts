import type { Product ,ProductsResponse} from "./type";
export async function getProducts():Promise<Product[]> {
    
    const response= await fetch('https://dummyjson.com/products?limit=30');
    if(!response.ok){
        throw new Error (`Request failed: ${response.status}`);
    }
    const data :ProductsResponse=await response.json()
    return data.products
  
}
