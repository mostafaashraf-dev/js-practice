import { books } from "./data";
import type { Book, User, UserResponse } from "./type";

const booksInstockTitles = books
  .filter((item) => item.inStock)
  .map((item) => item.title);

console.log(booksInstockTitles);

const uniqueCategory = new Set(books.map((book) => book.category));
console.log(uniqueCategory);
const categoryHasHistory = uniqueCategory.has("history");
console.log(categoryHasHistory);

function getFinalPrice(book: Book): number {
  const priceAfterDiscount = book.price - (book.discount ?? 0);
  return priceAfterDiscount;
}
console.log(getFinalPrice(books[1]));

const bookPrice = books.map((book) => book.title + ": " + getFinalPrice(book));
console.log(bookPrice.join("\n"));

const totalInstockPrices = books
  .filter((book) => book.inStock)
  .reduce((sum, book) => sum + getFinalPrice(book), 0);

console.log(totalInstockPrices);

const ids = new Set(books.map((item) => item.id));

const averagePages =
  books.reduce((sum, item) => sum + item.pages, 0) / books.length;
console.log(averagePages.toFixed(1));

const totalBooksByCategory = books.reduce(
  (acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>,
);

console.log(totalBooksByCategory);

const groupByAvailability = Object.groupBy(books, (item) => {
  if (item.inStock) return "available";
  else return "soldOut";
});
console.log(groupByAvailability);

const expensiveBook = books.toSorted(
  (a, b) => getFinalPrice(b) - getFinalPrice(a),
);

console.log(expensiveBook);

const { title } = expensiveBook[0];
console.log(title);

const topExpensivebook = expensiveBook.at(0);
console.log(topExpensivebook);

console.log(books[0].title);

function getBooksByCategory(books: Book[], category: string): Book[] {
  return books.filter((book) => book.category === category);
}
console.log(getBooksByCategory(books, "programming"));

function restock(books: Book[], id: number): Book[] {
  const idOfBook = books.findIndex((book) => book.id === id);
  if (idOfBook != -1) {
    const newBook = { ...books[idOfBook], inStock: true };
    const update = books.with(idOfBook, newBook);
    return update;
  } else {
    return books;
  }
}
console.log(restock(books, 5)[4]);
console.log(restock(books, 99));
console.log(books[4].inStock);

async function getUser(): Promise<User[]> {
  const response = await fetch("https://dummyjson.com/users?limit=10");
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  const data: UserResponse = await response.json();
  return data.users;
}

try {
  const data = await getUser();
  
   const datadetails=data.map(({firstName,lastName,address:{city}})=>`${firstName} ${lastName} - ${city}`)
    console.log(datadetails.join('\n'))
  
} catch (error) {
  console.error("notfound", error);
}
