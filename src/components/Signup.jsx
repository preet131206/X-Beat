import React from "react";
import LoginModal from "./LoginModal";

const Signup = ({ onClose, openLogin }) => {
  console.log("open sign");
  
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
      <div className="bg-[#0b0f14] w-280 sm:w-120 p-15 rounded-md relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-8 sm:right-3 text-gray-400 hover:text-white text-6xl sm:text-xl"
        >
          ✕
        </button>

        <h2 className="text-7xl sm:text-2xl font-semibold text-white mb-25 sm:mb-4">Signup</h2>

        <p className="text-gray-400 mb-20 sm:mb-10 text-6xl sm:text-base">
          Already have an Account?{" "}
          <span
            className="text-gray-300 cursor-pointer hover:text-white"
            onClick={openLogin}
          >
            Login
          </span>
        </p>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-15 sm:mb-8 px-8 sm:px-4 py-5 sm:py-3 bg-transparent border border-gray-600 text-white outline-none rounded-md hover:border-white text-5xl sm:text-base"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-15 sm:mb-8 px-8 sm:px-4 py-5 sm:py-3 bg-transparent border border-gray-600 text-white outline-none rounded-md hover:border-white text-5xl sm:text-base"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-15 sm:mb-8 px-8 sm:px-4 py-5 sm:py-3 bg-transparent border border-gray-600 text-white outline-none rounded-md hover:border-white text-5xl sm:text-base"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full mb-15 sm:mb-6 px-8 sm:px-4 py-5 sm:py-3 bg-transparent border border-gray-600 text-white outline-none rounded-md hover:border-white text-5xl sm:text-base"
        />

        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-5 sm:py-2 mb-12 sm:mb-6 rounded-md text-5xl sm:text-base">
          Signup
        </button>

        <div className="flex items-center gap-4 text-gray-400 mb-12 sm:mb-6 text-5xl sm:text-sm">
          <span className="flex-1 h-px bg-gray-600"></span>
          or signup with
          <span className="flex-1 h-px bg-gray-600"></span>
        </div>

        <div className="flex gap-8 sm:gap-3">
          <button className="flex-1 bg-blue-600 py-5 sm:py-2 text-white text-5xl sm:text-sm rounded">Facebook</button>
          <button className="flex-1 bg-red-500 py-5 sm:py-2 text-white text-5xl sm:text-sm rounded">Google</button>
          <button className="flex-1 bg-sky-500 py-5 sm:py-2 text-white text-5xl sm:text-sm rounded">Twitter</button>
        </div>

      </div>
    </div>
  );
};
export default Signup;
