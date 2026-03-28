"use client";
import { useState } from "react";
import Navbar from "./components/Navbar";
import FilterSidebar from "./components/FilterSidebar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

// We don't need to import assets. Just use the public folder paths!
export const infoProduct = [
  { id: 1, name: 'Asta Hoodie', price: 270, category: 'Hoodies', image: '/images/asta.png' },
  { id: 2, name: 'Bleach Hoodie', price: 250, category: 'Hoodies', image: '/images/bleach.png' },
  { id: 3, name: 'Gon Hoodie', price: 250, category: 'Hoodies', image: '/images/gon.jpeg' },
  { id: 4, name: 'Hachira Hoodie', price: 250, category: 'Hoodies', image: '/images/hachira.jpeg' },
  { id: 5, name: 'Hachira Sakher Hoodie', price: 250, category: 'Hoodies', image: '/images/hachira_sakher.jpg' },
  { id: 6, name: 'Hachirama Hoodie', price: 250, category: 'Hoodies', image: '/images/hachirama.png' },
  { id: 7, name: 'Hinata Hoodie', price: 250, category: 'Hoodies', image: '/images/hinata.png' },
  { id: 8, name: 'Hisoka Hoodie', price: 250, category: 'Hoodies', image: '/images/hisoka.png' },
  { id: 9, name: 'Luffy Hoodie', price: 250, category: 'Hoodies', image: '/images/luffy.png' },
  { id: 10, name: 'Luffy Gear 5 Hoodie', price: 250, category: 'Hoodies', image: '/images/luffygear5.jpeg' },
  { id: 11, name: 'Naruto Hoodie', price: 250, category: 'Hoodies', image: '/images/naruto.png' },
  { id: 12, name: 'Special Offer Hoodie', price: 250, category: 'Hoodies', image: '/images/offer.png' },
  { id: 13, name: 'Sabo Hoodie', price: 250, category: 'Hoodies', image: '/images/sabo.png' },
  { id: 14, name: 'Tanjiro Hoodie', price: 250, category: 'Hoodies', image: '/images/tanjiro.png' },
  { id: 15, name: 'Obito Hoodie', price: 250, category: 'Hoodies', image: '/images/ubito.png' },
  { id: 16, name: 'Zenitsu Hoodie', price: 250, category: 'Hoodies', image: '/images/zentsu.png' },
  { id: 17, name: 'Zoro Dragon Hoodie', price: 250, category: 'Hoodies', image: '/images/zoro_dragon.png' }
];

export default function Home() {
  // FIXED: Changed allProducts to infoProduct to match your array name
  const [products, setProducts] = useState(infoProduct);

  const handleFilter = (category) => {
    if (category === "All") {
      // FIXED: Changed allProducts to infoProduct
      setProducts(infoProduct);
    } else {
      // FIXED: Changed allProducts to infoProduct
      const filtered = infoProduct.filter((product) => product.category === category);
      setProducts(filtered);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1a1a1a] text-white font-sans">
      <Navbar />
      
      {/* Main Layout */}
      <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full p-4 gap-8">
        
        {/* Filter Section */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <FilterSidebar onFilter={handleFilter} />
        </aside>

        {/* Products Section */}
        <section className="flex-grow">
          <h2 className="text-xl mb-4 text-gray-300">Home / <span className="text-white font-bold">Products</span></h2>
          <ProductList products={products} />
        </section>

      </main>

      <Footer />
    </div>
  );
}