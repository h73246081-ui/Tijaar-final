import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const brands = [
  { name: "Apple", logo: "🍎" },
  { name: "Samsung", logo: "📱" },
  { name: "Nike", logo: "✓" },
  { name: "Adidas", logo: "⚡" },
  { name: "Sony", logo: "🎮" },
  { name: "LG", logo: "📺" },
  { name: "BMW", logo: "🚗" },
  { name: "Mercedes", logo: "⭐" },
  { name: "Toyota", logo: "🚙" },
  { name: "IKEA", logo: "🏠" },
  { name: "Rolex", logo: "⌚" },
  { name: "Canon", logo: "📷" },
];

const BrandsSlider = () => {
  return (
    <div className="py-12 px-4 lg:px-16 bg-white border-y border-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <p className="text-gray-500 text-sm uppercase tracking-wider font-medium">
          Trusted by Top Brands & Sellers
        </p>
      </motion.div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={40}
        slidesPerView={3}
        loop={true}
        speed={3000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: { slidesPerView: 4 },
          768: { slidesPerView: 6 },
          1024: { slidesPerView: 8 },
          1400: { slidesPerView: 10 },
        }}
        className="brands-swiper"
      >
        {brands.map((brand, index) => (
          <SwiperSlide key={index}>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center justify-center gap-2 py-4 px-6 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group"
            >
              <span className="text-4xl grayscale group-hover:grayscale-0 transition-all duration-300">
                {brand.logo}
              </span>
              <span className="text-sm font-medium text-gray-400 group-hover:text-gray-700 transition-colors">
                {brand.name}
              </span>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BrandsSlider;

