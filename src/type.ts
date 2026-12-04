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

export type Student ={
    id :number;
    name :string;
    grade : number;
    city : string;
    phone ?:string;
};

export type ToDo={
    userId:number;
    id:number;
    title: string;
    completed:boolean;

}
