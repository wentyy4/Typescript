"use strict";
function isValidProduct(product) {
    return (Number.isInteger(product.id) &&
        product.id > 0 &&
        product.name.trim().length > 0 &&
        Number.isFinite(product.price) &&
        product.price >= 0 &&
        Number.isFinite(product.rating) &&
        product.rating >= 0 &&
        product.rating <= 5);
}
function isValidQuantity(quantity) {
    return Number.isInteger(quantity) && quantity > 0;
}
// Finds one product by id and keeps the concrete product type in the result.
const findProduct = (products, id) => {
    if (!Array.isArray(products) || !Number.isInteger(id) || id <= 0) {
        return undefined;
    }
    return products.find((product) => isValidProduct(product) && product.id === id);
};
// Returns only products with a price that is not higher than the provided maximum.
const filterByPrice = (products, maxPrice) => {
    if (!Array.isArray(products) || !Number.isFinite(maxPrice) || maxPrice < 0) {
        return [];
    }
    return products.filter((product) => isValidProduct(product) && product.price <= maxPrice);
};
// Adds a product to the cart or increases its quantity if the product is already there.
const addToCart = (cart, product, quantity) => {
    if (!Array.isArray(cart) || !isValidProduct(product) || !isValidQuantity(quantity) || !product.inStock) {
        return cart;
    }
    const existingItem = cart.find((item) => item.product.id === product.id);
    if (existingItem) {
        return cart.map((item) => {
            if (item.product.id !== product.id) {
                return item;
            }
            return Object.assign(Object.assign({}, item), { quantity: item.quantity + quantity });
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
const calculateTotal = (cart) => {
    if (!Array.isArray(cart)) {
        return 0;
    }
    return cart.reduce((total, item) => {
        if (!isValidProduct(item.product) || !isValidQuantity(item.quantity)) {
            return total;
        }
        return total + item.product.price * item.quantity;
    }, 0);
};
const electronics = [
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
const clothing = [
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
const books = [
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
const phone = findProduct(electronics, 1);
const affordableClothing = filterByPrice(clothing, 1500);
const affordableBooks = filterByPrice(books, 1200);
let electronicsCart = [];
if (phone) {
    electronicsCart = addToCart(electronicsCart, phone, 1);
}
const hoodie = findProduct(clothing, 3);
let clothingCart = [];
if (hoodie) {
    clothingCart = addToCart(clothingCart, hoodie, 2);
}
const book = findProduct(books, 5);
let bookCart = [];
if (book) {
    bookCart = addToCart(bookCart, book, 1);
}
const electronicsTotal = calculateTotal(electronicsCart);
const clothingTotal = calculateTotal(clothingCart);
const bookTotal = calculateTotal(bookCart);
console.log("Found phone:", phone);
console.log("Affordable clothing:", affordableClothing);
console.log("Affordable books:", affordableBooks);
console.log("Electronics cart:", electronicsCart);
console.log("Clothing cart:", clothingCart);
console.log("Book cart:", bookCart);
console.log("Electronics total:", electronicsTotal);
console.log("Clothing total:", clothingTotal);
console.log("Book total:", bookTotal);
