import type { Student,Book } from "./type";
export const students :Student[] = [
  { id: 1, name: "Ali", grade: 85, city: "Cairo", phone: "0100" },
  { id: 2, name: "Sara", grade: 42, city: "Giza" },
  { id: 3, name: "Omar", grade: 67, city: "Cairo", phone: "0111" },
  { id: 4, name: "Mona", grade: 91, city: "Alex" },
  { id: 5, name: "Youssef", grade: 38, city: "Giza", phone: "0122" },
  { id: 6, name: "Nour", grade: 74, city: "Alex" },
];

export const books :Book[] = [
  { id: 1, title: "Clean Code", author: "Martin", price: 350, pages: 464, category: "programming", inStock: true, discount: 50 },
  { id: 2, title: "Atomic Habits", author: "Clear", price: 220, pages: 320, category: "self-help", inStock: false },
  { id: 3, title: "Refactoring", author: "Fowler", price: 400, pages: 448, category: "programming", inStock: true },
  { id: 4, title: "Deep Work", author: "Newport", price: 180, pages: 296, category: "self-help", inStock: true },
  { id: 5, title: "Dune", author: "Herbert", price: 250, pages: 612, category: "novel", inStock: false },
  { id: 6, title: "1984", author: "Orwell", price: 150, pages: 328, category: "novel", inStock: true, discount: 20 },
  { id: 7, title: "The Pragmatic Programmer", author: "Hunt", price: 380, pages: 352, category: "programming", inStock: false },
];