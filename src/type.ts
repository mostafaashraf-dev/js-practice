export type Product ={
id :number,
title :string,
price :number,
category :string,
rating :number,
stock :number,
brand? :string,
dimensions:{
    width : number,
    height : number,
    depth : number,
},
}
export type ProductsResponse = {
  products: Product[];
  total: number;
};