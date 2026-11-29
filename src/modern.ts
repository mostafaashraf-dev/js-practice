import { getProducts } from "./api";

const products=await getProducts()
const revers=products.toReversed()
console.log(revers[0].title);
console.log(products[0].title);

const discountedFirst={...products[0],price:products[0].price*0.90}

const productsWithDiscount=products.with(0,discountedFirst)

console.log(products[0].price)
console.log(productsWithDiscount[0].price.toFixed(2))

const find= products.find((product)=>product.category==="furniture")
const findlast= products.findLast((product)=>product.category==="furniture")

console.log(find?.title)
console.log(findlast?.title)

const copy=structuredClone(products[0])

copy.dimensions.width=99
console.log(products[0].dimensions.width)
console.log(copy.dimensions.width)

const categorey= new Set(products.map((item)=>item.category))

console.log(categorey);
console.log(categorey.size);
console.log(categorey.has("furniture"));
console.log(categorey.has("Laptop"));
const brands = new Set(products.map((product) => product.brand));
console.log(brands);

const newbrands=new Set(products.map((item)=>item.brand).filter((item)=>item !== undefined))
 
console.log(newbrands)

const lines = products.map((product) => `${product.title} - ${product.brand ?? "No brand"}`);
console.log(lines.join("\n"));

const cheapid=new Set(products.filter((item)=>item.price<20).map((item)=>item.id))
const topRatedIds=new Set (products.filter((item)=>item.rating>=4.5).map((item)=>item.id))


console.log(cheapid)
console.log(topRatedIds)
const bestdeals=cheapid.intersection(topRatedIds)
const bestoffer=cheapid.difference(topRatedIds)
const compo=cheapid.union(topRatedIds)
const names=products.filter((item)=>bestdeals.has(item.id)).map((item)=>item.title)
console.log(bestdeals)
console.log(bestoffer)
console.log(compo)
console.log(compo.size)
console.log(names)