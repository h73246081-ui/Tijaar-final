import React from "react";
import { motion } from "framer-motion";
import { Heart, Star, BadgeCheck, Store, Truck, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const featuredProducts = [
  {
    id: 1,
    title: "iPhone 15 Pro Max 256GB",
    price: 1299,
    originalPrice: 1499,
    vendor: "TechStore Pro",
    image: "/assets/sample-image.webp",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 1250,
    shipping: "Free Shipping",
    inStock: true,
  },
  {
    id: 2,
    title: "Designer Leather Jacket",
    price: 299,
    originalPrice: 399,
    vendor: "Fashion Hub",
    image: "/assets/sample-image.webp",
    badge: "On Sale",
    rating: 4.8,
    reviews: 856,
    shipping: "Free Shipping",
    inStock: true,
  },
  {
    id: 3,
    title: "Modern Sofa Set 3-Piece",
    price: 1899,
    originalPrice: 2299,
    vendor: "Home Essentials",
    image: "/assets/sample-image.webp",
    badge: "New Arrival",
    rating: 4.7,
    reviews: 342,
    shipping: "Free Delivery",
    inStock: true,
  },
  {
    id: 4,
    title: "Gaming Laptop RTX 4070",
    price: 1999,
    originalPrice: 2499,
    vendor: "TechZone",
    image: "/assets/sample-image.webp",
    badge: "Limited Stock",
    rating: 4.9,
    reviews: 2100,
    shipping: "Free Shipping",
    inStock: true,
  },
  {
    id: 5,
    title: "Wireless Earbuds Pro",
    price: 199,
    originalPrice: 249,
    vendor: "AudioMax",
    image: "/assets/sample-image.webp",
    badge: "Hot Deal",
    rating: 4.8,
    reviews: 1890,
    shipping: "Free Shipping",
    inStock: true,
  },
];

const getBadgeColor = (badge) => {
  switch (badge) {
    case "Best Seller":
      return "bg-gradient-to-r from-amber-500 to-orange-500";
    case "On Sale":
      return "bg-gradient-to-r from-red-500 to-pink-500";
    case "New Arrival":
      return "bg-gradient-to-r from-[#1790d7] to-[#4db3e8]";
    case "Limited Stock":
      return "bg-gradient-to-r from-purple-600 to-indigo-600";
    case "Hot Deal":
      return "bg-gradient-to-r from-red-500 to-pink-500";
    default:
      return "bg-gradient-to-r from-[#1790d7] to-[#4db3e8]";
  }
};

const FeaturedListings = () => {
  return (
    <div className="py-16 px-4 lg:px-16 bg-gradient-to-b from-gray-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center mb-10"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
            Best Sellers
          </h2>
          <p className="text-gray-500 mt-2">Top-rated products from verified vendors</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="featured-prev p-2.5 bg-white border border-gray-200 rounded-full hover:bg-[#1790d7] hover:text-white hover:border-[#1790d7] transition-all duration-300 shadow-sm">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="featured-next p-2.5 bg-white border border-gray-200 rounded-full hover:bg-[#1790d7] hover:text-white hover:border-[#1790d7] transition-all duration-300 shadow-sm">
            <ChevronRight className="w-5 h-5" />
          </button>
          <button className="hidden md:flex items-center gap-2 px-6 py-3 border-2 border-[#1790d7] text-[#1790d7] rounded-full font-semibold hover:bg-[#1790d7] hover:text-white transition-all duration-300 ml-2">
            View All Products
          </button>
        </div>
      </motion.div>

      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={24}
        slidesPerView={1}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        navigation={{
          prevEl: ".featured-prev",
          nextEl: ".featured-next",
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1400: { slidesPerView: 4 },
        }}
        className="featured-swiper"
      >
        {featuredProducts.map((product, index) => (
          <SwiperSlide key={product.id}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                
                <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold text-white rounded-full ${getBadgeColor(product.badge)}`}>
                  {product.badge}
                </span>

                <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white hover:scale-110 transition-all duration-300 group">
                  <Heart className="w-5 h-5 text-gray-600 group-hover:text-red-500 group-hover:fill-red-500 transition-colors" />
                </button>

                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-white text-sm font-medium">{product.rating}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg line-clamp-1 mb-2">
                  {product.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Store className="w-4 h-4" />
                  <span>{product.vendor}</span>
                  <BadgeCheck className="w-4 h-4 text-blue-500" />
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <Truck className="w-4 h-4 text-green-500" />
                  <span>{product.shipping}</span>
                  <span className="mx-1">•</span>
                  <span className="text-xs">({product.reviews.toLocaleString()} reviews)</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    {product.originalPrice && (
                      <p className="text-xs text-gray-400 line-through mb-1">
                        ${product.originalPrice.toLocaleString()}
                      </p>
                    )}
                    <p className="text-2xl font-bold bg-gradient-to-r from-[#1790d7] to-[#4db3e8] bg-clip-text text-transparent">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                  <button className="px-5 py-2.5 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95 transition-all duration-300">
                    Shop Now
                  </button>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeaturedListings;
