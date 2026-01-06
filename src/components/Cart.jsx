import React from "react";
import { BsCartX } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { RiDeleteBinLine } from "react-icons/ri";

const Cart = ({ onClose }) => {
  const { items, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = useCart();
  const navigate = useNavigate();

  const total = items.reduce((s, it) => s + (it.finalPrice || 0) * (it.quantity || 1), 0);

  if (!items || items.length === 0) {
    return (
      <div className="flex items-center justify-center z-50 w-320 sm:w-full">
        <div className="bg-[#121212] w-full mt-40 sm:mt-10 h-80 flex flex-col items-center justify-center">
          <BsCartX className="text-red-600 text-9xl sm:text-8xl mb-6" />
          <div className="text-gray-400 text-5xl sm:text-3xl mb-6">Your Cart is Empty</div>
          <button
            onClick={() => navigate("/allproducts")}
            className="bg-red-600 text-white px-8 sm:px-6 py-4 sm:py-2 rounded hover:bg-red-700 text-4xl sm:text-lg"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#121212] text-gray-300 px-55 pt-30 flex gap-10">
      <div className="flex-1">
        {items.map((it) => (
          <div key={it.id} className="flex gap-6 bg-[#181818] p-6 rounded">
            <img src={it.images?.[0]} alt={it.title} className="w-60 h-60 object-contain" />
            <div className="flex-1">
              <h3 className="text-2xl text-gray-400 font-semibold mt-15">{it.title} {it.info}</h3>
              <div className="flex items-center gap-4">
              <div>
              <p className="text-gray-400 text-xl font-semibold mt-6">₹{it.finalPrice.toLocaleString("en-IN")}</p>
              </div>
              <p className="line-through text-xl text-gray-400 mt-6">₹{it.originalPrice.toLocaleString("en-IN")}</p>
              </div>
              <div className="flex items-center gap-3 mt-5">
                <button
                  title="Decrease"
                  onClick={() => decreaseQuantity(it.id)}
                  className="px-2 py-1 bg-gray-900 rounded"
                >
                  -
                </button>
                <div className="px-3">{it.quantity || 1}</div>
                <button
                  title="Increase"
                  onClick={() => increaseQuantity(it.id)}
                  className="px-2 py-1 bg-gray-900 rounded"
                >
                  +
                </button>
                <button
                  title="Remove item"
                  onClick={() => removeFromCart(it.id)}
                  className="ml-auto text-sm text-gray-400 hover:text-white flex items-center gap-2"
                >
                  <RiDeleteBinLine className="text-2xl"/>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="w-130">
        <div className="bg-[#121212] p-10 rounded">
          <h4 className="text-gray-400 text-2xl mb-15 font-bold">Order Summary ({items.length} item{items.length>1?'s':''})</h4>
          <div className="flex justify-between text-gray-400 text-[18px] mb-4">
            <div>Original Price</div>
            <div>₹{items.reduce((s, it) => s + (it.originalPrice || 0) * (it.quantity || 1), 0).toLocaleString("en-IN")}</div>
          </div>
          <div className="flex justify-between text-gray-400 mb-4 text-[18px]">
            <div>Discount</div>
            <div className="text-green-500">-₹{(items.reduce((s, it) => s + ((it.originalPrice || 0) - (it.finalPrice || 0)) * (it.quantity || 1), 0)).toLocaleString("en-IN")}</div>
          </div>
          <div className="flex justify-between text-gray-400 mb-8 text-[18px]">
            <div>Delivery</div>
            <div className="text-green-500">Free</div>
          </div>
          <hr className="border-gray-700 my-4" />
          <div className="flex justify-between text-3xl font-bold mb-8 text-gray-400">
            <div>Total Price</div>
            <div>₹{total.toLocaleString("en-IN")}</div>
          </div>
          <button className="w-full bg-red-600 text-white py-2 rounded">Checkout</button>
          <button 
          onClick={() => navigate("/allproducts")}
          className="w-full bg-red-600 text-white py-2 rounded mt-3 cursor-pointer">Continue Shopping</button>

        </div>
      </div>
    </div>
  );
};

export default Cart;
