type BaseProduct = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
  rating: number;
};

type Electronics = BaseProduct & {
  category: "electronics";
  brand: string;
  warrantyMonths: number;
  powerWatts: number;
};

type Clothing = BaseProduct & {
  category: "clothing";
  size: "XS" | "S" | "M" | "L" | "XL";
  color: string;
  material: string;
};

type Book = BaseProduct & {
  category: "books";
  author: string;
  pages: number;
  language: string;
};

type CartItem<T extends BaseProduct> = {
  product: T;
  quantity: number;
};

function isValidProduct(product: BaseProduct): boolean {
  return (
    Number.isInteger(product.id) &&
    product.id > 0 &&
    product.name.trim().length > 0 &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    Number.isFinite(product.rating) &&
    product.rating >= 0 &&
    product.rating <= 5
  );
}

function isValidQuantity(quantity: number): boolean {
  return Number.isInteger(quantity) && quantity > 0;
}

// Finds one product by id and keeps the concrete product type in the result.
const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
  if (!Array.isArray(products) || !Number.isInteger(id) || id <= 0) {
    return undefined;
  }

  return products.find((product: T): boolean => isValidProduct(product) && product.id === id);
};

// Returns only products with a price that is not higher than the provided maximum.
const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
  if (!Array.isArray(products) || !Number.isFinite(maxPrice) || maxPrice < 0) {
    return [];
  }

  return products.filter((product: T): boolean => isValidProduct(product) && product.price <= maxPrice);
};

// Adds a product to the cart or increases its quantity if the product is already there.
const addToCart = <T extends BaseProduct>(
  cart: CartItem<T>[],
  product: T,
  quantity: number
): CartItem<T>[] => {
  if (!Array.isArray(cart) || !isValidProduct(product) || !isValidQuantity(quantity) || !product.inStock) {
    return cart;
  }

  const existingItem: CartItem<T> | undefined = cart.find(
    (item: CartItem<T>): boolean => item.product.id === product.id
  );

  if (existingItem) {
    return cart.map((item: CartItem<T>): CartItem<T> => {
      if (item.product.id !== product.id) {
        return item;
      }

      return {
        ...item,
        quantity: item.quantity + quantity,
      };
    });
  }

  return [
    ...cart,
    {
      product,
      quantity,
    },
  ];
};

// Calculates the total cart value while ignoring invalid cart items.
const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
  if (!Array.isArray(cart)) {
    return 0;
  }

  return cart.reduce((total: number, item: CartItem<T>): number => {
    if (!isValidProduct(item.product) || !isValidQuantity(item.quantity)) {
      return total;
    }

    return total + item.product.price * item.quantity;
  }, 0);
};

const electronics: Electronics[] = [
  {
    id: 1,
    name: "Smartphone",
    price: 10000,
    inStock: true,
    rating: 4.8,
    category: "electronics",
    brand: "Pixel",
    warrantyMonths: 24,
    powerWatts: 25,
  },
  {
    id: 2,
    name: "Laptop",
    price: 42000,
    inStock: true,
    rating: 4.9,
    category: "electronics",
    brand: "Lenovo",
    warrantyMonths: 36,
    powerWatts: 65,
  },
];

const clothing: Clothing[] = [
  {
    id: 3,
    name: "Cotton Hoodie",
    price: 1800,
    inStock: true,
    rating: 4.5,
    category: "clothing",
    size: "L",
    color: "Black",
    material: "Cotton",
  },
  {
    id: 4,
    name: "Linen Shirt",
    price: 1200,
    inStock: false,
    rating: 4.2,
    category: "clothing",
    size: "M",
    color: "White",
    material: "Linen",
  },
];

const books: Book[] = [
  {
    id: 5,
    name: "TypeScript Handbook",
    price: 900,
    inStock: true,
    rating: 4.7,
    category: "books",
    author: "Microsoft",
    pages: 320,
    language: "English",
  },
  {
    id: 6,
    name: "Clean Code",
    price: 1500,
    inStock: true,
    rating: 4.6,
    category: "books",
    author: "Robert C. Martin",
    pages: 464,
    language: "English",
  },
];

const phone: Electronics | undefined = findProduct(electronics, 1);
const affordableClothing: Clothing[] = filterByPrice(clothing, 1500);
const affordableBooks: Book[] = filterByPrice(books, 1200);

let electronicsCart: CartItem<Electronics>[] = [];

if (phone) {
  electronicsCart = addToCart(electronicsCart, phone, 1);
}

const hoodie: Clothing | undefined = findProduct(clothing, 3);
let clothingCart: CartItem<Clothing>[] = [];

if (hoodie) {
  clothingCart = addToCart(clothingCart, hoodie, 2);
}

const book: Book | undefined = findProduct(books, 5);
let bookCart: CartItem<Book>[] = [];

if (book) {
  bookCart = addToCart(bookCart, book, 1);
}

const electronicsTotal: number = calculateTotal(electronicsCart);
const clothingTotal: number = calculateTotal(clothingCart);
const bookTotal: number = calculateTotal(bookCart);

console.log("Found phone:", phone);
console.log("Affordable clothing:", affordableClothing);
console.log("Affordable books:", affordableBooks);
console.log("Electronics cart:", electronicsCart);
console.log("Clothing cart:", clothingCart);
console.log("Book cart:", bookCart);
console.log("Electronics total:", electronicsTotal);
console.log("Clothing total:", clothingTotal);
console.log("Book total:", bookTotal);
