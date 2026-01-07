import axios from "axios";
const API_URL = "https://app-backend-ruby.vercel.app";
const getProducts = async (filters = {}) => {
  try {
    let query = "";
    if (Object.keys(filters).length > 0) {
      const queryString = new URLSearchParams(filters).toString();
      query = `?${queryString}`;
    }
    const response = await axios.get(`${API_URL}/xbeat/products${query}`);
    return response.data.data; // :white_tick: products array
  } catch (error) {
    console.warn("error in get products:", error);
    return [];
  }
};


const getProductbyId = async (id) => {
  try {
    if (!id) return null;
    const response = await axios.get(
      `${API_URL}/xbeat/product/${id}`
    );
    return response.data.data;
  } catch (error) {
    console.warn("error in get product by id:", error);
    return null;
  }
};


export default {
  getProducts,
  getProductbyId,
};