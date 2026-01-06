import React, { useState, useRef, useEffect } from "react";
import { IoIosSearch } from "react-icons/io";
import { AiOutlineClose } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import productapi from "../productapi.js";

const SearchBar = ({ isOpen, onClose }) => {
    const [searchInput, setSearchInput] = useState("");
    const [showResults, setShowResults] = useState(false);
    const navigate = useNavigate();
    const inputRef = useRef(null);

    const [searchResults, setSearchResults] = useState([]);
    const [allProducts, setAllProducts] = useState([]);


    useEffect(() => {
        const productload = async () => {
            const data = await productapi.getProducts();
            setAllProducts(data);
        };
        productload();
    }, []);



    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setSearchInput(query);

        if (query.trim() === "") {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        // Filter products based on search query
        const results = allProducts.filter(
            (product) =>
                product.title?.toLowerCase().includes(query) ||
                product.brand?.toLowerCase().includes(query) ||
                product.category?.toLowerCase().includes(query) ||
                product.type?.toLowerCase().includes(query) ||
                product.info?.toLowerCase().includes(query)
        );

        setSearchResults(results);
        setShowResults(true);
    };

    const handleProductClick = (productId) => {
        navigate(`/product-details/${productId}`);
        handleClose();
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && searchInput.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchInput)}`);
            handleClose();
        }
    };

    const handleClose = () => {
        setSearchInput("");
        setShowResults(false);
        setSearchResults([]);
        onClose();
    };

    if (!isOpen) return null;
    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-opacity-40 z-40 backdrop-blur-xs"
                onClick={handleClose}
            />

            {/* Search Modal */}
            <div className="fixed top-14 left-1/2 -translate-x-1/2 w-full max-w-2xl mx-auto px-4 z-50">
                <div className="p-0">
                    <div className="flex items-center gap-3 bg-[#2a2a2a] border border-gray-700 rounded-md px-4 py-3 hover:border-gray-600 duration-200">
                        <IoIosSearch className="text-[#A9AFC3] text-2xl flex-shrink-0" />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search for product..."
                            value={searchInput}
                            onChange={handleSearch}
                            onKeyPress={handleKeyPress}
                            className="bg-[#2a2a2a] outline-none text-[#A9AFC3] placeholder-gray-500 w-full text-lg"
                        />
                        <AiOutlineClose
                            className="text-[#A9AFC3] text-2xl cursor-pointer hover:text-white duration-200 flex-shrink-0"
                            onClick={handleClose}
                        />
                    </div>

                    {/* Search Results Dropdown */}
                    {showResults && searchResults.length > 0 && (
                        <div className="mt-4 bg-[#2a2a2a] border border-gray-500 rounded-md max-h-96 overflow-y-auto">
                            {searchResults.slice(0, 8).map((product) => (
                                <div
                                    key={product._id}
                                    onClick={() => handleProductClick(product._id)}
                                    className="flex items-center gap-3 p-3 cursor-pointer hover:bg-[#161819]"
                                >
                                    <img
                                        src={product.images?.[0]}
                                        alt={product.title}
                                        className="w-14 h-14 object-cover rounded flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-400 text-lg font-medium truncate ml-3 hover:text-red-500">
                                            {product.title}
                                        </p>
                                        {/* <p className="text-gray-500 text-xs">{product.brand}</p> */}
                                        <p className="text-red-500 text-base font-semibold ml-3">
                                            ₹{product.finalPrice}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {searchResults.length > 8 && (
                                <div className="p-3 text-center text-gray-400 text-sm">
                                    +{searchResults.length - 8} more results
                                </div>
                            )}
                        </div>
                    )}

                    {/* No Results Message */}
                    {showResults &&
                        searchResults.length === 0 &&
                        searchInput.trim() !== "" && (
                            <div className="mt-4 p-4 bg-[#0b0f14] border border-gray-700 rounded-md">
                                <p className="text-gray-400 text-center text-sm">
                                    No products found for "{searchInput}"
                                </p>
                            </div>
                        )}
                </div>
            </div>
        </>
    );
};

export default SearchBar;
