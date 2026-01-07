// TopProduct.js
import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import productapi from "../productapi.js";

function TopProduct({data}) {


  const [filteredProducts,setfilteredProducts] = useState([]);
  
    useEffect(()=>{
      const productload = async () =>{
        const TopProduct = await productapi.getProducts();
        setfilteredProducts(TopProduct);
      };
      productload();
    },[]);


  const [showAll, setShowAll] = useState(false);

  const filteredProduct = filteredProducts.slice(0, showAll ? 18 : 11);

  const { addToCart } = useCart();

  return (
    <div className="bg-[#121212] min-h-screen flex pt-40 sm:pt-20 w-320 sm:w-full">
      <div className="flex-1 flex flex-col items-center pt-0 pb-20 w-full">
        <h2 className="text-gray-400 text-8xl sm:text-3xl font-bold mt-5 sm:mt-10 mb-20 sm:mb-10 px-4">Top Products</h2>

        {/* Product Grid */}
        <div className="w-full flex flex-col items-center px-20 sm:px-55">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3  w-full">
            {filteredProduct.map((item) => (
              <div
                key={item.id}
                className="bg-[#161819] shadow-lg border border-gray-400 rounded-md overflow-hidden flex flex-col h-full transition-transform hover:scale-102"
              >
                <div className="flex flex-col flex-grow">
                  {/* Wrap image in Link to product details */}
                  <Link to={`/product-details/${item._id}`} className="flex-shrink-0">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="h-200 sm:h-60 w-full object-contain m-auto mt-3 mb-2 cursor-pointer"
                    />
                  </Link>

                  <div className="bg-[#121212] w-full px-5 py-10 sm:py-10 flex flex-col flex-grow">
                    <p className="text-red-500 text-6xl sm:text-sm">★★★★★</p>
                    <p className="text-gray-400 font-semibold text-6xl sm:text-2xl mt-10 sm:mt-2 line-clamp-2">{item.title}</p>
                    <h6 className="text-gray-400 mt-8 sm:mt-1 text-5xl sm:text-xs md:text-sm line-clamp-2">{item.info}</h6>

                    <hr className=" border-gray-50 border-t sm:border-gray-700 mt-15 sm:mt-3" />

                    <div className="flex gap-2 items-center mt-3 flex-wrap">
                      <p className="text-gray-400 font-semibold text-8xl sm:text-2xl">₹{item.finalPrice.toLocaleString("en-IN")}</p>
                      <p className="text-gray-400 font-semibold text-6xl sm:text-xl line-through">₹{item.originalPrice.toLocaleString("en-IN")}</p>
                    </div>  

                    <button
                      onClick={() => addToCart(item)}
                      className="mt-12 sm:mt-4 bg-red-700 hover:bg-red-600 text-white py-6 sm:py-2 px-3 rounded-md font-semibold duration-200 cursor-pointer w-full sm:text-md transition-all"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Browse All Card */}
            {!showAll && (
              <div
                className="bg-[#161819] shadow-lg border border-gray-400 flex justify-center items-center cursor-pointer rounded-md flex-col h-350 sm:h-135 hover:scale-102 "
                onClick={() => setShowAll(true)}
              >
                <Link to={"/allproducts"} className="w-full h-full flex justify-center items-center">
                  <div className="flex flex-col text-gray-400 text-6xl sm:text-3xl hover:text-gray-200 text-centee py-10">
                    <h1>Browse All</h1>
                    <h1>Products ➜</h1>
                    
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopProduct;


