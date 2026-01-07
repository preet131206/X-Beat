// ProductDetails.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import reviewsData from "../Data/reviews.js";
import { Link } from "react-router-dom";
import productapi from "../productapi.js";

function ProductDetails() {

  const [products, setProducts] = useState([]);

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productload = async () => {
      const data = await productapi.getProductbyId(id);
      setProduct(data);
      setLoading(false);
    };

    productload();
  }, [id]);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await productapi.getProducts();
      setProducts(data);
    };
    loadProducts();
  }, []);


  useEffect(() => {
    if (product?.images?.length) {
      setMainImage(product.images[0]);
    }
  }, [product]);

  const [activeTab, setActiveTab] = useState("specification");



  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // const product = products.find((p) => String(p._id) === String(id));

  const { addToCart } = useCart();
  const [mainImage, setMainImage] = useState("");


  if (loading) return <div>Loading...</div>;


  if (!product) {
    return <div className="text-center text-gray-400 mt-20">Product not found.</div>;
  }

  const discount = product.originalPrice - product.finalPrice;
  const discountPercent = Math.round((discount / product.originalPrice) * 100);
  return (
    <>
      <div className="bg-[#121212] text-gray-300 px-45 sm:px-55 py-60 sm:py-25 pb-50 w-320 sm:w-full">
        <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Thumbnails and main image */}
          <div className="w-full lg:w-1/2 flex flex-col lg:flex-row gap-15 sm:gap-6">
            <div className="flex lg:flex-col gap-10 sm:gap-14 items-center">
              {product.images?.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.title} thumbnail ${index + 1}`}
                  className={`w-50 sm:w-25 w-50 sm:h-25 p-2 object-contain cursor-pointer border-2 ${mainImage === img ? "border-white" : "border-[#606060]"}`}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
            <div className="flex-1 flex justify-center items-start">
              <img src={mainImage} alt={product.title} className=" w-[1000px] sm:w-[550px] h-auto object-contain" />
            </div>
          </div>

          {/* Right: Product details */}
          <div className="w-1/2 flex flex-col">
            <h1 className="text-6xl md:text-3xl lg:text-4xl font-bold text-gray-200 mt-10 sm:mt-0">{product.title}</h1>
            <p className="text-gray-400 font-medium mt-2 text-5xl md:text-lg mt-10 sm:mt-0">{product.info}</p>

            <div className="flex items-center gap-3 mt-4">
              <p className="text-red-600 font-bold text-8xl sm:text-lg">★★★★★</p>
              <p className="text-gray-400 text-4xl sm:text-lg">{product.ratings} Ratings</p>
            </div>

            <hr className="border-gray-700 my-4" />

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <p className="text-6xl md:text-4xl font-bold text-gray-200">₹{product.finalPrice.toLocaleString("en-IN")}</p>
              <div>
                <p className="text-5xl md:text-4xl line-through text-gray-400">₹{product.originalPrice.toLocaleString("en-IN")}</p>
              </div>
              <p className="text-green-500 font-semibold text-5xl sm:text-sm">You save: ₹{discount.toLocaleString("en-IN")} ({discountPercent}%)</p>
              <span className="ml-auto bg-green-600 px-3 py-1 rounded text-4xl sm:text-sm font-semibold text-white">In Stock</span>
            </div>

            <p className="text-4xl sm:text-xs text-gray-400 mt-4">(Inclusive of all taxes)</p>

            <hr className="border-gray-700 my-6" />

            <h3 className="font-semibold text-5xl sm:text-lg text-gray-200 mb-5 sm:mb-2">Offers and Discounts</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="text-3xl sm:text-lg border border-gray-500 px-10 sm:px-3 py-2 rounded hover:bg-gray-700 text-gray-400">No Cost EMI on Credit Card</button>
              <button className="text-3xl sm:text-lg border border-gray-500 px-10 sm:px-3 py-2 rounded hover:bg-gray-700 text-gray-400">Pay Later & Avail Cashback</button>
            </div>

            <hr className="border-gray-700 my-6" />

            <button onClick={() => addToCart(product)} className="bg-red-700 hover:bg-red-600 text-white py-6 sm:py-3 rounded font-semibold text-5xl sm:text-lg w-80 sm:w-48 mt-2">Add to cart</button>
          </div>
        </div>
      </div>

      <div className="bg-[#121212] flex flex-wrap gap-8 justify-center py-4 w-320 sm:w-full">
        <button onClick={() => setActiveTab("specification")} className={`px-3 py-1 rounded-md text-4xl sm:text-lg ${activeTab === "specification" ? "bg-red-600 text-white" : "text-gray-400 hover:bg-red-600 hover:text-white"}`}>
          Specification
        </button>
        <button onClick={() => setActiveTab("overview")} className={`px-3 py-1 rounded-md text-4xl sm:text-lg ${activeTab === "overview" ? "bg-red-600 text-white" : "text-gray-400 hover:bg-red-600 hover:text-white"}`}>
          Overview
        </button>
        <button onClick={() => setActiveTab("reviews")} className={`px-3 py-1 rounded-md text-4xl sm:text-lg ${activeTab === "reviews" ? "bg-red-600 text-white" : "text-gray-400 hover:bg-red-600 hover:text-white"}`}>
          Reviews
        </button>
      </div>

      {activeTab === "specification" && (
        <div className="text-gray-400 text-5xl sm:text-xl bg-[#121212] py-8 px-30 sm:px-170 w-320 sm:w-full">
          <div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-2 gap-4">
            <ul className="space-y-5">
              <li>Brand</li>
              <li>Generic Name</li>
              <li>Headphone Type</li>
              <li>Model</li>
              <li>Connectivity</li>
              <li>Microphone</li>
            </ul>
            <ul className="space-y-5 text-right font-bold">
              <li>{product.brand}</li>
              <li>{product.title}</li>
              <li>{product.category}</li>
              <li>{product.type}</li>
              <li>{product.connectivity}</li>
              <li>Yes</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === "overview" && (
        <div className="bg-[#121212] text-gray-400 px-20 sm:px-120 py-6 w-320 sm:w-full ">
          <h2 className="text-6xl sm:text-xl mb-10 sm:mb-4">The <span className="text-red-600 font-semibold">{product.title}</span> {product.category} provides with fabulous sound quality</h2>
          <ul className="list-disc ml-6 space-y-2 mb-10 sm:mb-6 text-5xl sm:text-xl">
            <li>Sound Tuned to Perfection</li>
            <li>Comfortable to Wear</li>
            <li>Long Hours Playback Time</li>
          </ul>
          <p className="leading-15 sm:leading-7 text-4xl sm:text-xl">Buy the <span className="font-semibold text-6xl sm:text-xl">{product.title}</span> {product.category} which offers you a fabulous music experience by providing awesome sound quality that you can never move on from. Enjoy perfect flexibility and mobility with amazing musical quality.</p>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="bg-[#121212] text-gray-400 px-100 sm:px-195 py-6 w-320 sm:w-full">
          {reviewsData.map((rev) => (
            <div key={rev.id} className="pt-5">
              <div className="flex items-center gap-4">
                <img src="/images/products/user.png" alt="user" className="rounded-full h-30 sm:h-10 w-30 sm:w-10" />
                <div>
                  <h3 className="font-bold text-5xl sm:text-lg text-gray-400">{rev.name}</h3>
                  <p className="text-red-500 text-4xl sm:text-sm">{"★".repeat(rev.rateCount)}<span className="text-gray-500 ml-2">| {rev.date}</span></p>
                </div>
              </div>
              <p className="mt-2 text-gray-400 pb-5 text-3xl sm:text-sm:">{rev.review}</p>
            </div>
          ))}
        </div>
      )}

      <h2 className="bg-[#121212] text-gray-400 px-20 pb-6 text-8xl sm:text-3xl font-bold pt-6 text-center w-320 sm:w-full">Related Products</h2>
      <div className="bg-[#121212] px-20 pb-12 w-320 sm:w-full">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {products.filter((item) => item.category === product.category && item._id !== product._id).slice(0, 4).map((item) => (
            <div key={item._id} className="bg-[#161819] shadow-lg border border-gray-400 rounded overflow-hidden">
              <Link to={`/product-details/${item._id}`}>
                <img src={item.images[0]} alt={item.title} className="sm:w-full w-320 h-220 sm:h-90 object-contain bg-[#161819] p-4" />
              </Link>
              <div className="bg-[#121212] w-full px-4 py-4">
                <p className="text-red-500 text-6xl sm:text-lg">★★★★★</p>
                <p className="text-gray-400 font-semibold text-6xl sm:text-lg mt-2">{item.title}</p>
                <p className="text-gray-500 text-5xl sm:text-sm mt-1">{item.info}</p>
                <hr className="border-t border-gray-700 mt-3" />
                <div className="flex gap-2 items-center mt-3">
                  <p className="text-gray-400 font-semibold text-6xl sm:text-xl">₹{item.finalPrice.toLocaleString("en-IN")}</p>
                  <p className="text-gray-500 text-5xl sm:text-sm line-through">₹{item.originalPrice.toLocaleString("en-IN")}</p>
                </div>
                <button className=" text-5xl sm:text-sm mt-4 bg-red-700 hover:bg-red-600 text-white w-full py-5 sm:py-2 rounded-md font-semibold duration-200">Add to cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default ProductDetails;
