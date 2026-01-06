import React, { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { AiOutlineShoppingCart, AiOutlineUser } from "react-icons/ai";
import { Link } from "react-router-dom";
import LoginModal from "./LoginModal";
import AuthModal from "./AuthModal";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";
import Cart from "./Cart";

const Navbar = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const { items } = useCart();

  return (
    <>
      <div className="fixed bg-black transition:bg-black text-[#A9AFC3] py-8 sm:py-3 md:py-7 lg:py-4 px-15 sm:px-55 text-2xl sm-text-3xl top-0 left-0 flex items-center justify-between z-10 w-full">
        <div className="flex items-center gap-13">
          <Link to="/">
            <p className="font-bold text-[#A9AFC3] text-8xl sm:text-2xl cursor-pointer ">
              X-Beat
            </p>
          </Link>
        </div>
        <div className="flex items-center gap-13 relative">
          <IoIosSearch
            className="duration-200 hover:text-white cursor-pointer text-8xl sm:text-3xl "
            onClick={() => setShowSearch(true)}
          />
          <Link to="/cart" className="relative">
            <AiOutlineShoppingCart
              className="duration-200 hover:text-white cursor-pointer text-8xl sm:text-3xl"
            />
            {items && items.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </Link>
          <AiOutlineUser
            className="duration-200 hover:text-white cursor-pointer text-8xl sm:text-3xl"
            onClick={() => setShowUserMenu(!showUserMenu)}
          />
          {showUserMenu && (
            <div className="absolute right-0 top-full mt-10 sm:mt-4 w-150 sm:w-72 bg-[#0b0f14] border border-gray-700 rounded-md p-10 sm:p-5 text-base">
              <p className="text-8xl sm:text-3xl font-semibold text-white">Hello!</p>
              <p className="text-gray-400 mt-6 sm:mt-3 mb-6 sm:mb-4 text-5xl sm:text-lg">
                Access account and manage orders
              </p>
              <button
                className="w-full border border-gray-500 py-2 mb-4 hover:bg-gray-800 text-5xl sm:text-lg"
                onClick={() => {
                  setShowLogin(true);
                  setShowUserMenu(false);
                }}
              >
                Login / Signup
              </button>
              <ul className="space-y-2 text-gray-300 text-3xl sm:text-lg">
                <li className="hover:text-white cursor-pointer">Orders</li>
                <li className="hover:text-white cursor-pointer">Wishlist</li>
                <li className="hover:text-white cursor-pointer">Gift Cards</li>
                <li className="hover:text-white cursor-pointer">Saved Cards</li>
                <li className="hover:text-white cursor-pointer">Saved Addresses</li>
              </ul>
            </div>
          )}
        </div>
      </div>
      {showLogin && <AuthModal onClose={() => setShowLogin(false)} />}
      {showCart && <Cart onClose={() => setShowCart(false)} />}
      {showSearch && <SearchBar isOpen={showSearch} onClose={() => setShowSearch(false)} />}
    </>
  );
};
export default Navbar;
