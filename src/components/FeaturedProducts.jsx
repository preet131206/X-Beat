import React, {useEffect,useState} from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import productapi from "../productapi.js";

function FeaturedProducts() {


const [featuredProducts,setfeaturedProducts] = useState([]);

  
    useEffect(()=>{
      const productload = async () =>{
        const FeaturedProducts = await productapi.getProducts({tag : "featured-product"});
        setfeaturedProducts(FeaturedProducts);
      };
      productload();
    },[]);



  return (
    <div className="bg-[#121212] h-220 sm:h-180 pt-10 sm:px-50 w-320 sm:w-full">
      <p className="text-8xl sm:text-3xl text-gray-400 text-center font-bold mb-30">
        Featured Products
      </p>

      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={4}
        loop
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000 }}
        spaceBetween={40}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {featuredProducts.map((item) => (
          <SwiperSlide key={item._id}>
            <Link to={`/product-details/${item._id}`}>
              <div className="text-center text-gray-400">
                <p className="text-3xl sm:text-lg font-semibold mb-10">
                  {item.title}
                </p>

                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="h-80 w-80 object-contain mx-auto cursor-pointer hover:scale-105 duration-200"
                />

                <div className="flex justify-center gap-6 mt-10">
                  <p className="text-gray-400 font-bold text-4xl sm:text-2xl">
                    ₹{item.finalPrice}
                  </p>
                  {item.originalPrice && (
                    <p className="text-gray-400 font-bold text-4xl sm:text-2xl line-through mb-25">
                      ₹{item.originalPrice}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default FeaturedProducts;
