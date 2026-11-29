type Product ={
id :number,
title :string,
price :number,
category :string,
rating :number,
stock :number,
brand :string,
dimensions:{
    width : number,
    height : number,
    depth : number,
},
}
type ProductsResponse = {
  products: Product[];
  total: number;
};
async function getProducts() {
    try{
    const response= await fetch('https://dummyjson.com/products?limit=30');
    if(!response.ok){
        throw new Error (`Request failed: ${response.status}`);
    }
    const data :ProductsResponse=await response.json()
    console.log(data)
    const products=data.products;
    const list=products.map((item)=>`${item.title} - $${item.price} - ${item.category}`)
    console.log(list.join('\n'))
    const filtaration=products.filter((item)=>item.price<20 && item.stock>0)
    console.log(filtaration)

    const all= products.reduce((acc,item)=>{
        acc[item.category]=(acc[item.category]||0)+item.price*item.stock;
        return acc;
    }, {} as Record<string, number>)
    console.log(all)
    const rate=products.reduce((acc,item)=>acc.rating>item.rating ?acc:item)

    console.log(rate)

    for(const item of products){
        if(item.rating<4){
            console.log(item)
            break
        }
    }
    const {title,price,dimensions:{width}}={...products[0]}
console.log(title,price,width)

const sale ={...products[0],price :price-((price*10)/100),dimensions:{...products[0].dimensions ,width:28},}
console.log(sale)
const sortedByPrice = products.toSorted((a, b) => a.price - b.price);
console.log(sortedByPrice[0])
console.log(sortedByPrice.at(-1))
}catch (error){
 console.error("Something went wrong:", error);

}
}
getProducts()