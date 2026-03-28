"use client";
import Image from "next/image";
import { useState } from "react";

export default function ProductCard({ product }) {
  // State to keep track of the chosen size
  const [selectedSize, setSelectedSize] = useState("");

  // Available sizes
  const sizes = ["S", "M", "L", "XL"];

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before ordering!");
      return;
    }

    // --- WHATSAPP LOGIC ---
    // 1. Put your WhatsApp number here (with country code, but without the + sign)
    // Example: 212600000000 for a Moroccan number
    const phoneNumber = "212763241643";

    // 2. Create the message the customer will send you
    const message = `Salam! Bghit ncomandi had lproduit:\n\n*Produit:* ${product.name}\n*Taille:* ${selectedSize}\n*Taman:* ${product.price.toFixed(0)} DH.`;

    // 3. Encode the message so it works in a URL
    const encodedMessage = encodeURIComponent(message);

    // 4. Create the final WhatsApp link
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // 5. Open the link in a new tab/window
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="border border-gray-800 bg-[#2a2a2a] rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Product Image */}
      <div className="relative w-full h-64 mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-md"
          // Fixes the "missing sizes prop" warning
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          // Fixes the "LCP" warning (loads the top images instantly)
          priority={true}
        />
      </div>

      {/* Product Info */}
      <h2 className="text-lg font-bold text-white">{product.name}</h2>
      <p className="text-sm text-gray-400 mb-2">{product.category}</p>
      <p className="text-xl font-semibold text-green-500 mb-4">
        {product.price.toFixed(0)} DH
      </p>

      {/* Size Selector */}
      <div className="mb-4">
        <p className="text-sm text-gray-300 mb-2">Size:</p>
        <div className="flex gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-10 h-10 rounded-md font-medium transition-colors border ${
                selectedSize === size
                  ? "bg-blue-600 border-blue-600 text-white" // Selected state
                  : "bg-transparent border-gray-600 text-gray-300 hover:border-gray-400" // Unselected state
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Add to Cart (WhatsApp) Button */}
      <button
        onClick={handleAddToCart}
        className="mt-2 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors flex justify-center items-center gap-2"
      >
        {selectedSize
          ? `Order Size ${selectedSize} via WhatsApp`
          : "Select a Size"}
      </button>
    </div>
  );
}
