import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Timer, Flame, Percent, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const deals = [
  {
    id: 1,
    title: "Gaming Console Bundle",
    originalPrice: 599,
    salePrice: 449,
    discount: 25,
    image: "/assets/sample-image.webp",
    endsIn: "2h 45m",
    sold: 78,
    total: 100,
  },
  {
    id: 2,
    title: "Smart Watch Pro Max",
    originalPrice: 399,
    salePrice: 279,
    discount: 30,
    image: "/assets/sample-image.webp",
    endsIn: "5h 12m",
    sold: 45,
    total: 80,
  },
  {
    id: 3,
    title: "Wireless Noise Cancelling Headphones",
    originalPrice: 349,
    salePrice: 199,
    discount: 43,
    image: "/assets/sample-image.webp",
    endsIn: "1h 30m",
    sold: 92,
    total: 100,
  },
  {
    id: 4,
    title: "4K Action Camera",
    originalPrice: 299,
    salePrice: 179,
    discount: 40,
    image: "/assets/sample-image.webp",
    endsIn: "3h 20m",
    sold: 60,
    total: 75,
  },
  {
    id: 5,
    title: "Robot Vacuum Cleaner",
    originalPrice: 499,
    salePrice: 329,
    discount: 34,
    image: "/assets/sample-image.webp",
    endsIn: "8h 15m",
    sold: 33,
    total: 50,
  },
];

const DealsSlider = () => {
  return (
    <div className="py-16 px-4 lg:px-16 bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"
        ></motion.div>
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-10 right-10 w-48 h-48 bg-white/20 rounded-full blur-3xl"
        ></motion.div>
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-10"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                <Flame className="w-10 h-10 text-yellow-300" />
              </motion.div>
              Flash Deals
            </h2>
            <p className="text-white/80 mt-2">Limited time offers - Grab them fast!</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="deals-prev p-2.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full hover:bg-white hover:text-orange-600 transition-all duration-300 text-white">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="deals-next p-2.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full hover:bg-white hover:text-orange-600 transition-all duration-300 text-white">
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="hidden md:flex items-center gap-2 px-6 py-3 bg-white text-orange-600 rounded-full font-semibold hover:bg-orange-50 transition-all duration-300 shadow-lg ml-2">
              View All Deals
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            prevEl: ".deals-prev",
            nextEl: ".deals-next",
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1400: { slidesPerView: 4 },
          }}
          className="deals-swiper"
        >
          {deals.map((deal, index) => (
            <SwiperSlide key={deal.id}>
              <Link to={`/product/${deal.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-xl cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={deal.image}
                      alt={deal.title}
                      className="w-full h-full object-cover"
                    />
                    
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-red-600 text-white px-3 py-1.5 rounded-full font-bold text-sm">
                      <Percent className="w-4 h-4" />
                      {deal.discount}% OFF
                    </div>

                    <button 
                      onClick={(e) => e.preventDefault()}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
                    >
                      <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 hover:fill-red-500 transition-colors" />
                    </button>

                    <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full">
                      <Timer className="w-4 h-4 text-amber-400" />
                      <span className="text-sm font-medium">Ends in {deal.endsIn}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 text-lg line-clamp-1 mb-3 hover:text-red-600 transition-colors">
                      {deal.title}
                    </h3>

                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl font-bold text-red-600">
                        ${deal.salePrice}
                      </span>
                      <span className="text-gray-400 line-through text-lg">
                        ${deal.originalPrice}
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Sold: {deal.sold}</span>
                        <span>Available: {deal.total - deal.sold}</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(deal.sold / deal.total) * 100}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                        ></motion.div>
                      </div>
                    </div>

                    <span className="block w-full py-3 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-xl font-semibold text-center hover:shadow-lg active:scale-95 transition-all duration-300">
                      Grab This Deal
                    </span>
                  </div>
                </motion.div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default DealsSlider;
