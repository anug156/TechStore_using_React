const products = [
  {
    id: 1,
    name: "Apple iMac 27, 1TB HDD, Retina 5K",
    price: 169999,
    originalPrice: 199999,
    discount: "35% OFF",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    isBestSeller: true,
    brand: "Apple",
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro Max, 1TB",
    price: 129999,
    rating: 4.9,
    discount: "15% OFF",
    image:
      "data:image/webp;base64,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",
    isBestSeller: true,
    brand: "Apple",
  },
  {
    id: 3,
    name: "iPad Pro 13-Inch (M4): XDR Display, 512GB",
    price: 89999,
    rating: 4.9,
    discount: "35% OFF",
    image:
      "data:image/webp;base64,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",
    brand: "Apple",
  },
  {
    id: 4,
    name: "PlayStation 5 Console - 1TB, PRO Controller",
    price: 68999,
    rating: 4.8,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800",
    brand: "Sony",
  },
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra, 512GB",
    price: 124999,
    rating: 4.8,
    discount: "18% OFF",
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800",
    isBestSeller: true,
    brand: "Samsung",
  },
  {
    id: 6,
    name: "Samsung Galaxy Tab S9+, 256GB",
    price: 89999,
    rating: 4.7,
    discount: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&q=80&w=800",
    brand: "Samsung",
  },
  {
    id: 7,
    name: "Samsung Odyssey G5 Gaming Monitor 27-inch",
    price: 25999,
    rating: 4.6,
    discount: "25% OFF",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    brand: "Samsung",
  },
  {
    id: 8,
    name: "Samsung Galaxy Buds2 Pro",
    price: 14999,
    rating: 4.5,
    discount: "30% OFF",
    image:
      "https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&q=80&w=800",
    brand: "Samsung",
  },
  {
    id: 9,
    name: "Samsung 55-inch Crystal 4K Smart TV",
    price: 54999,
    rating: 4.7,
    discount: "22% OFF",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800",
    brand: "Samsung",
  },
  {
    id: 10,
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 29999,
    rating: 4.9,
    discount: "15% OFF",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    isBestSeller: true,
    brand: "Sony",
  },
  {
    id: 11,
    name: "Sony PlayStation 5 Digital Edition",
    price: 44990,
    rating: 4.9,
    discount: "12% OFF",
    image:
      "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&q=80&w=800",
    brand: "Sony",
  },
  {
    id: 12,
    name: "Sony Bravia 65-inch 4K Google TV",
    price: 89990,
    rating: 4.7,
    discount: "18% OFF",
    image:
      "https://m.media-amazon.com/images/I/81F8ezikv-L._AC_UY327_FMwebp_QL65_.jpg",
    brand: "Sony",
  },
  {
    id: 13,
    name: "Sony Alpha ZV-E10 Mirrorless Camera",
    price: 69990,
    rating: 4.8,
    discount: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
    brand: "Sony",
  },
  {
    id: 14,
    name: "Sony SRS-XB100 Portable Speaker",
    price: 5990,
    rating: 4.5,
    discount: "25% OFF",
    image:
      "https://m.media-amazon.com/images/I/61C1YkP5lzL._AC_UY327_FMwebp_QL65_.jpg",
    brand: "Sony",
  },
  {
    id: 15,
    name: "Dell XPS 13 Laptop, Intel i7, 16GB RAM",
    price: 129999,
    rating: 4.6,
    discount: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800",
    brand: "Dell",
  },
  {
    id: 16,
    name: "Dell Inspiron 15 Laptop, Ryzen 5",
    price: 58999,
    rating: 4.4,
    discount: "28% OFF",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800",
    brand: "Dell",
  },
  {
    id: 17,
    name: "Dell 24-inch Full HD Monitor",
    price: 12999,
    rating: 4.5,
    discount: "32% OFF",
    image:
      "https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&q=80&w=800",
    brand: "Dell",
  },
  {
    id: 18,
    name: "Dell Alienware Gaming Mouse",
    price: 4999,
    rating: 4.3,
    discount: "35% OFF",
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800",
    brand: "Dell",
  },
  {
    id: 19,
    name: "Dell Latitude 5440 Business Laptop",
    price: 94999,
    rating: 4.5,
    discount: "18% OFF",
    image:
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&q=80&w=800",
    brand: "Dell",
  },
  {
    id: 20,
    name: "HP Pavilion 15 Laptop, i5 13th Gen",
    price: 67999,
    rating: 4.4,
    discount: "27% OFF",
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800",
    brand: "HP",
  },
];

export default products;
