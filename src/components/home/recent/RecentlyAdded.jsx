import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Clock, MapPin, Sparkles, ChevronRight, ChevronLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const recentItems = [
  {
    id: 1,
    title: "Gaming Laptop RTX 4080",
    price: 2499,
    location: "Al Barsha",
    image: "/assets/sample-image.webp",
    category: "Electronics",
    time: "Just now",
  },
  {
    id: 2,
    title: "Vintage Dining Table",
    price: 850,
    location: "Jumeirah",
    image: "/assets/sample-image.webp",
    category: "Furniture",
    time: "5 mins ago",
  },
  {
    id: 3,
    title: "Mountain Bike - Trek",
    price: 1200,
    location: "Sports City",
    image: "/assets/sample-image.webp",
    category: "Sports",
    time: "12 mins ago",
  },
  {
    id: 4,
    title: "Persian Cat - Female",
    price: 500,
    location: "Mirdif",
    image: "/assets/sample-image.webp",
    category: "Animals",
    time: "18 mins ago",
  },
  {
    id: 5,
    title: "DJI Mavic 3 Pro Drone",
    price: 1800,
    location: "DIFC",
    image: "/assets/sample-image.webp",
    category: "Electronics",
    time: "25 mins ago",
  },
  {
    id: 6,
    title: "Baby Stroller - Bugaboo",
    price: 450,
    location: "Arabian Ranches",
    image: "/assets/sample-image.webp",
    category: "Family",
    time: "32 mins ago",
  },
  {
    id: 7,
    title: "Camping Tent 6 Person",
    price: 280,
    location: "Al Quoz",
    image: "/assets/sample-image.webp",
    category: "Camping",
    time: "45 mins ago",
  },
  {
    id: 8,
    title: "Professional Camera Kit",
    price: 3200,
    location: "Media City",
    image: "/assets/sample-image.webp",
    category: "Electronics",
    time: "1 hour ago",
  },
];

const RecentlyAdded = () => {
  return (
    <div className="py-16 px-4 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center mb-10"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-[#4db3e8]" />
            Recently Added
          </h2>
          <p className="text-gray-500 mt-2">Fresh listings just posted</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="recent-prev p-2.5 bg-white border border-gray-200 rounded-full hover:bg-[#1790d7] hover:text-white hover:border-[#1790d7] transition-all duration-300 shadow-sm">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="recent-next p-2.5 bg-white border border-gray-200 rounded-full hover:bg-[#1790d7] hover:text-white hover:border-[#1790d7] transition-all duration-300 shadow-sm">
            <ChevronRight className="w-5 h-5" />
          </button>
          <button className="hidden md:flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 ml-2">
            See All New
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={2}
        navigation={{
          prevEl: ".recent-prev",
          nextEl: ".recent-next",
        }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
          1400: { slidesPerView: 6 },
        }}
        className="recent-swiper"
      >
        {recentItems.map((item, index) => (
          <SwiperSlide key={item.id}>
            <Link to={`/product/${item.id}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-green-500 text-white px-2 py-0.5 rounded-full text-xs font-medium">
                    <Clock className="w-3 h-3" />
                    {item.time}
                  </div>

                  <button 
                    onClick={(e) => e.preventDefault()}
                    className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Heart className="w-4 h-4 text-gray-600 hover:text-red-500 hover:fill-red-500 transition-colors" />
                  </button>

                  <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white px-2 py-0.5 rounded text-xs">
                    {item.category}
                  </div>
                </div>

                <div className="p-3">
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-1 mb-1 group-hover:text-[#1790d7] transition-colors">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1 text-gray-400 text-xs mb-2">
                    <MapPin className="w-3 h-3" />
                    <span className="line-clamp-1">{item.location}</span>
                  </div>

                  <p className="text-lg font-bold text-[#1790d7]">
                    ${item.price.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default RecentlyAdded;
