// const products = [
//   { id: 1, name: "Laptop", price: 25000, category: "electronics", inStock: true },
//   { id: 2, name: "Headphones", price: 1500, category: "electronics", inStock: false },
//   { id: 3, name: "T-shirt", price: 400, category: "clothes", inStock: true },
//   { id: 4, name: "Jeans", price: 900, category: "clothes", inStock: true },
//   { id: 5, name: "Coffee Mug", price: 150, category: "home", inStock: true },
//   { id: 6, name: "Lamp", price: 700, category: "home", inStock: false },
// ];


//const ages = users.map((user) => user.age);
// const available =products.filter((product)=>product.inStock);

// const electric = products.filter((categ)=>categ.category==="electronics")

// const sale =electric.reduce((acc,flash)=>acc+flash.price,0)


// const cheapest = products.reduce((acc,price)=>price.price<acc.price ?price:acc)

// const totalByCategory = products.reduce((acc,product)=>{
//   acc[product.category]=(acc[product.category ]||0 )+product.price;
//     return acc;}, {} as Record<string, number>)

// ===== Exercise 2: async/await + fetch =====

// async function getusers() {
// try{
  
//     const response=await fetch ("https://jsonplaceholder.typicode.com/userss");
//     const users= await response.json()
//     console.log(users)
//     if(!response.ok){throw new Error(`Request failed: ${response.status}`);}
// const people = users.map((user) => `${user.name} - ${user.address.city}`);

//    console.log(people.join("\n"))
// }catch (error){
//   console.error("Something went wrong:", error);
// }
// }
// getusers();












type user ={
  name :string,
  id : number,
  email : string,
  address :{
    city : string
  },

};
async function getusers() {

  try{
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    if(!response.ok){
      throw new Error(`Request failed: ${response.status}`);
    }
        const Users :user[] = await response.json()
      console.log(Users[0])
    const people =Users.map((user)=>`${user.name} - ${user.address.city}`)
    console.log(people.join('\n'))
    console.log(Users[0])
    const updateduser ={...Users[0],address:{...Users[0].address, city:'cairo'},}
    updateduser.name='Mostafa'
   
    console.log(updateduser)
console.log(Users[0].name, Users[0].address.city);
  }catch (error){
 console.error("Something went wrong:", error);
  }
  
}

getusers()