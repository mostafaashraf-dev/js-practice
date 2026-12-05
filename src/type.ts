export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  stock: number;
  brand?: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
};
export type ProductsResponse = {
  products: Product[];
  total: number;
};

export type Student = {
  id: number;
  name: string;
  grade: number;
  city: string;
  phone?: string;
};

export type ToDo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  pages: number;
  category: string;
  inStock: boolean;
  discount?: number;
};

export type User = {
  firstName: string;
  lastName: string;
  address: {
    city: string;
  };
};
export type UserResponse = {
  users: User[];
  
};
