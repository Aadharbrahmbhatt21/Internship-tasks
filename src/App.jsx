import { useState, useEffect } from "react";
import Cart from "./components/cart";

function App() {
  const [data, setData] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const json = await res.json();
      setData(json);
    };

    fetchData();
  }, []);

  const filteredData = category
    ? data.filter((item) => item.category === category)
    : data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6">

      {/* Header */}
      <h1 className="text-4xl font-extrabold text-center mb-10 
                     bg-gradient-to-r from-teal-400 to-emerald-400 
                     bg-clip-text text-transparent drop-shadow-lg">
        Your Mart Store
      </h1>

      {/* Category Filter */}
      <div className="flex justify-center mb-10">
        <select
          className="px-5 py-2 rounded-xl text-white 
                     bg-black/40 backdrop-blur-xl border border-teal-400/40
                     focus:ring-2 focus:ring-teal-400 transition cursor-pointer"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="men's clothing">Men’s Clothing</option>
          <option value="women's clothing">Women’s Clothing</option>
          <option value="jewelery">Jewellery</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {/* Product Grid */}
      <div
        className="
          grid gap-10
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-4
        "
      >
        {filteredData.map((product, index) => (
          <div
            key={index}
            className="
              bg-black/30 backdrop-blur-xl 
              border border-emerald-400/30
              shadow-xl shadow-emerald-500/20
              rounded-2xl p-6 
              hover:shadow-emerald-400/40 hover:scale-[1.04]
              hover:border-emerald-300
              transition duration-300
            "
          >
            <div className="flex justify-center mb-5">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain 
                           hover:scale-110 transition duration-300"
                loading="lazy"
              />
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold text-white line-clamp-2 mb-3">
              {product.title}
            </h2>

            {/* Category Tag */}
            <span
              className="
                inline-block px-3 py-1 rounded-full text-xs font-semibold
                bg-gradient-to-r from-teal-500 to-emerald-500 text-white mb-3
                shadow-md
              "
            >
              {product.category}
            </span>

            {/* Description */}
            <p className="text-sm text-gray-300 line-clamp-3 mb-4">
              {product.description}
            </p>

            {/* Price */}
            <p className="font-bold text-xl text-teal-300 mb-3">
              ₹ {(product.price * 80).toFixed(0)}
            </p>

            {/* Rating */}
            <p className="text-sm text-gray-400 mb-4">
              ⭐ {product.rating.rate} | {product.rating.count} reviews
            </p>

            {/* Button */}
            <Cart
              className="w-full py-2 rounded-xl text-black font-semibold
             bg-gradient-to-r from-teal-300 to-emerald-300
             hover:from-emerald-300 hover:to-teal-300
             shadow-md hover:shadow-2xl transition"
              text="Add to cart"
              id = {product.id}
            />

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
