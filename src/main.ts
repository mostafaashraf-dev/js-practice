const products = [
  { id: 1, name: "Laptop", price: 25000, category: "electronics", inStock: true },
  { id: 2, name: "Headphones", price: 1500, category: "electronics", inStock: false },
  { id: 3, name: "T-shirt", price: 400, category: "clothes", inStock: true },
  { id: 4, name: "Jeans", price: 900, category: "clothes", inStock: true },
  { id: 5, name: "Coffee Mug", price: 150, category: "home", inStock: true },
  { id: 6, name: "Lamp", price: 700, category: "home", inStock: false },
];



const available =products.filter((product)=>product.inStock);

const electric = products.filter((categ)=>categ.category==="electronics")

const sale =electric.reduce((acc,flash)=>acc+flash.price,0)


const cheapest = products.reduce((acc,price)=>price.price<acc.price ?price:acc)

const totalByCategory = products.reduce((acc,product)=>{
  acc[product.category]=(acc[product.category ]||0 )+product.price;
    return acc;}, {} as Record<string, number>)
