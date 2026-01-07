import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import CartContext from '../context/CartContext';
import SearchContext from '../context/SearchContext';
import productapi from '../productapi';

const AllProducts = () => {
  const [sortBy, setSortBy] = useState('Latest');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState(19990);
    const [products, setProducts] = useState([]);

  const [filteredProducts, setFilteredProducts] = useState(products);
  const { addToCart } = useContext(CartContext);
  const { searchTerm } = useContext(SearchContext);


useEffect(() => {
  const productload = async () => {
    const allProducts = await productapi.getProducts();
    setProducts(allProducts);
  };
  productload();
}, []);


  

  // Chunk array function
  const chunkArray = (array, size) => {
    let result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  };

  useEffect(() => {
    let filtered = products.filter(product => {
      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const priceMatch = product.finalPrice <= priceRange;
      
      // Enhanced search logic for multiple words
      const searchMatch = searchTerm === '' || (() => {
        const searchWords = searchTerm.toLowerCase().split(/\s+/).filter(word => word.length > 0);
        const productText = (product.title + ' ' + product.brand + ' ' + product.info + ' ' + product.category).toLowerCase();
        return searchWords.every(word => productText.includes(word));
      })();
      
      return brandMatch && categoryMatch && priceMatch && searchMatch;
    });

    // Sort
    switch (sortBy) {
      case 'Latest':
        filtered = filtered.sort((a, b) => b.id - a.id);
        break;
      case 'Featured':
        filtered = filtered.filter(p => p.f).concat(filtered.filter(p => !p.f));
        break;
      case 'Top Rated':
        filtered = filtered.sort((a, b) => b.rateCount - a.rateCount);
        break;
      case 'Price (Lowest First)':
        filtered = filtered.sort((a, b) => a.finalPrice - b.finalPrice);
        break;
      case 'Price (Highest First)':
        filtered = filtered.sort((a, b) => b.finalPrice - a.finalPrice);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [sortBy, selectedBrands, selectedCategories, priceRange, searchTerm]);

  const handleBrandChange = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const rows = chunkArray(filteredProducts, 4);

  return (
    <div className="bg-[#121212] min-h-screen pt-20 flex">
      
      {/* SIDEBAR */}
      <div className="w-[280px] p-6 border-r border-gray-800">
        
        {/* SORT */}
        <h1 className="text-[#A9AFC3] font-bold text-xl">Sort By</h1>
        <hr className="border-gray-700 mt-3" />

        <ul className="text-[#A9AFC3] mt-4 space-y-2 text-sm">
          {['Latest', 'Featured', 'Top Rated', 'Price (Lowest First)', 'Price (Highest First)'].map((option) => (
            <li
              key={option}
              className={`cursor-pointer hover:text-red-500 ${sortBy === option ? 'text-red-500' : ''}`}
              onClick={() => setSortBy(option)}
            >
              {option}
            </li>
          ))}
        </ul>

        {/* FILTER */}
        <h1 className="text-[#A9AFC3] font-bold text-xl mt-8">Filter By</h1>
        <hr className="border-gray-700 mt-3" />

        {/* BRANDS */}
        <h2 className="text-[#A9AFC3] font-semibold mt-4">Brands</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {["JBL", "boAt", "Sony"].map((brand) => (
            <li key={brand} className="flex items-center gap-3">
              <input
                type="checkbox"
                id={brand}
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="w-4 h-4 accent-red-600"
              />
              <label htmlFor={brand} className="text-[#A9AFC3] cursor-pointer">
                {brand}
              </label>
            </li>
          ))}
        </ul>

        {/* CATEGORY */}
        <h2 className="text-[#A9AFC3] font-semibold mt-6">Category</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {["Headphones", "Earbuds", "Earphones", "Neckbands"].map(
            (cat) => (
              <li key={cat} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  _id={cat}
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                  className="w-4 h-4 accent-red-600"
                />
                <label htmlFor={cat} className="text-[#A9AFC3] cursor-pointer">
                  {cat}
                </label>
              </li>
            )
          )}
        </ul>

        {/* PRICE */}
        <h2 className="text-[#A9AFC3] font-semibold mt-6">Price</h2>
        <p className="text-[#A9AFC3] mt-2">₹{priceRange.toLocaleString('en-IN')}</p>

        <input
          type="range"
          min="449"
          max="19990"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full mt-2 accent-red-600"
        />
      </div>

      {/* PRODUCTS AREA */}
      <div className="flex-1 p-10 text-white ">
        {/* Product Rows */}
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-5 mt-5 ml-30">
            {row.map((product) => (
              <div
                key={product.id}
                className="bg-[#161819] shadow-lg w-90  border border-gray-400"
              >
                <div className="flex flex-col">
                  {/* Wrap image in Link to product details */}
                  <Link to={`/product-details/${product._id}`}>
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-48 w-48 m-auto mt-4 mb-2 cursor-pointer hover:scale-105 duration-200"
                    />
                  </Link>

                  <div className="bg-[#121212] w-full px-4 py-6 rounded-b-md">
                    <p className="text-red-500">★★★★★</p>
                    <p className="text-gray-400 font-semibold text-xl mt-2">{product.title}</p>
                    <h6 className="text-gray-400 mt-1 text-sm">{product.info}</h6>

                    <hr className="border-t border-gray-700 mt-3" />

                    <div className="flex gap-3 items-center mt-3">
                      <p className="text-gray-400 font-semibold text-2xl">₹{product.finalPrice.toLocaleString("en-IN")}</p>
                      <p className="text-gray-400 font-semibold text-lg line-through">₹{product.originalPrice.toLocaleString("en-IN")}</p>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="mt-3 bg-red-700 hover:bg-red-600 text-white px-16 py-2 rounded-md font-semibold duration-200 cursor-pointer"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
