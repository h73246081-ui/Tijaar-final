import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import {
  Car,
  Building2,
  Smartphone,
  Wrench,
  HandHelping,
  Tent,
  Dumbbell,
  PawPrint,
  Users,
  Gift,
  Sofa,
  Briefcase,
  GraduationCap,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Heart,
  Star,
  X,
} from "lucide-react";
import { subCategories } from "../../data/Subcategories";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";

const categoryIcons = {
  Automotive: Car,
  Property: Building2,
  Electronics: Smartphone,
  Contracting: Wrench,
  Services: HandHelping,
  Camping: Tent,
  Sports: Dumbbell,
  Animals: PawPrint,
  Family: Users,
  Gifts: Gift,
  Furniture: Sofa,
  Jobs: Briefcase,
  Education: GraduationCap,
  Other: MoreHorizontal,
};

const categoryColors = {
  Automotive: "from-blue-500 to-cyan-500",
  Property: "from-amber-500 to-orange-500",
  Electronics: "from-purple-500 to-pink-500",
  Contracting: "from-slate-500 to-gray-600",
  Services: "from-teal-500 to-green-500",
  Camping: "from-emerald-500 to-lime-500",
  Sports: "from-red-500 to-rose-500",
  Animals: "from-yellow-500 to-amber-500",
  Family: "from-pink-500 to-rose-400",
  Gifts: "from-violet-500 to-purple-500",
  Furniture: "from-orange-500 to-red-500",
  Jobs: "from-indigo-500 to-blue-500",
  Education: "from-cyan-500 to-blue-500",
  Other: "from-gray-500 to-slate-500",
};

const CategoryMegaMenu = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileActiveCategory, setMobileActiveCategory] = useState(null);
  const timeoutRef = useRef(null);
  const categories = Object.keys(subCategories);

  const handleMouseEnter = (category) => {
    if (window.innerWidth < 1024) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveCategory(category);
    setIsMenuOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth < 1024) return;
    timeoutRef.current = setTimeout(() => {
      setIsMenuOpen(false);
      setActiveCategory(null);
    }, 200);
  };

  const handleMenuMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleMenuMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMenuOpen(false);
      setActiveCategory(null);
    }, 200);
  };

  const handleMobileClick = (category) => {
    if (mobileActiveCategory === category) {
      setMobileActiveCategory(null);
    } else {
      setMobileActiveCategory(category);
    }
  };

  return (
    <div className="relative bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="relative flex items-center">
          <button className="category-prev p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0">
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>

          <Swiper
            modules={[Navigation, FreeMode]}
            spaceBetween={2}
            slidesPerView="auto"
            freeMode={true}
            navigation={{
              prevEl: ".category-prev",
              nextEl: ".category-next",
            }}
            className="flex-1 category-swiper"
          >
            {categories.map((category) => {
              const Icon = categoryIcons[category] || MoreHorizontal;
              return (
                <SwiperSlide key={category} className="!w-auto">
                  <div
                    onClick={() => handleMobileClick(category)}
                    onMouseEnter={() => handleMouseEnter(category)}
                    onMouseLeave={handleMouseLeave}
                    className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 sm:py-3 cursor-pointer transition-all duration-200 border-b-2 ${
                      activeCategory === category || mobileActiveCategory === category
                        ? "border-[#1790d7] bg-[#1790d7]/5"
                        : "border-transparent hover:bg-gray-50"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${activeCategory === category || mobileActiveCategory === category ? "text-[#1790d7]" : "text-gray-500"}`} />
                    <span className={`text-xs sm:text-sm font-medium whitespace-nowrap ${activeCategory === category || mobileActiveCategory === category ? "text-[#1790d7]" : "text-gray-700"}`}>
                      {category}
                    </span>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          <button className="category-next p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0">
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && activeCategory && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            onMouseEnter={handleMenuMouseEnter}
            onMouseLeave={handleMenuMouseLeave}
            className="hidden lg:block absolute left-0 right-0 top-full z-50 bg-white shadow-2xl border-t border-gray-100"
          >
            <div className="max-w-7xl mx-auto p-4">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${categoryColors[activeCategory]} mb-3`}>
                    <div className="flex items-center gap-2 mb-2">
                      {(() => {
                        const Icon = categoryIcons[activeCategory];
                        return <Icon className="w-6 h-6 text-white" />;
                      })()}
                      <h3 className="text-lg font-bold text-white">{activeCategory}</h3>
                    </div>
                    <p className="text-white/80 text-xs">
                      {subCategories[activeCategory].items.length} subcategories • {subCategories[activeCategory].products.length}+ products
                    </p>
                  </div>
                  
                  <Link to={`/category/${activeCategory}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-2 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      View All {activeCategory}
                      <ArrowRight className="w-3 h-3" />
                    </motion.button>
                  </Link>
                </div>

                <div className="col-span-4">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Subcategories</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {subCategories[activeCategory].items.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <Link to={`/category/${activeCategory}/${item}`}>
                          <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-gray-50 group transition-colors">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${categoryColors[activeCategory]}`}></div>
                            <span className="text-gray-700 text-xs group-hover:text-[#1790d7] transition-colors">{item}</span>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="col-span-5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Featured Products</h4>
                    <div className="flex items-center gap-2">
                      <button className="featured-products-prev p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <ChevronLeft className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="featured-products-next p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <ChevronRight className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <Swiper
                    modules={[Navigation]}
                    spaceBetween={12}
                    slidesPerView="auto"
                    navigation={{
                      prevEl: `.featured-products-prev`,
                      nextEl: `.featured-products-next`,
                    }}
                    className="featured-products-swiper"
                  >
                    {subCategories[activeCategory].products.map((product, index) => (
                      <SwiperSlide key={index} className="!w-40">
                        <Link 
                          to={`/product/${product.id || product.title.replace(/\s+/g, '-').toLowerCase()}`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -3 }}
                            className="bg-gray-50 rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-all"
                          >
                            <div className="relative h-24 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute top-1.5 right-1.5">
                                <button 
                                  onClick={(e) => e.preventDefault()}
                                  className="p-1 bg-white/90 rounded-full hover:bg-white transition-colors"
                                >
                                  <Heart className="w-3 h-3 text-gray-500 hover:text-red-500 transition-colors" />
                                </button>
                              </div>
                              {product.tags?.[0] && (
                                <div className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full text-[10px] font-medium text-white bg-gradient-to-r ${categoryColors[activeCategory]}`}>
                                  {product.tags[0]}
                                </div>
                              )}
                            </div>
                            <div className="p-2">
                              <h5 className="text-xs font-semibold text-gray-800 line-clamp-1 mb-1 group-hover:text-[#1790d7] transition-colors">
                                {product.title}
                              </h5>
                              <div className="flex items-center justify-between">
                                <span className="text-[#1790d7] font-bold text-sm">${product.price}</span>
                                <div className="flex items-center gap-0.5 text-gray-400 text-[10px]">
                                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                                  <span>4.8</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </Link>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">Quick Links:</span>
                    {subCategories[activeCategory].items.slice(0, 4).map((item, index) => (
                      <Link key={index} to={`/category/${activeCategory}/${item}`}>
                        <span className="text-xs text-[#1790d7] hover:underline">{item}</span>
                      </Link>
                    ))}
                  </div>
                  <Link to={`/category/${activeCategory}`}>
                    <span className="text-xs text-gray-500 hover:text-[#1790d7] flex items-center gap-1 transition-colors">
                      See all in {activeCategory}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileActiveCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-gray-50 border-t border-gray-100 overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = categoryIcons[mobileActiveCategory];
                    return (
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${categoryColors[mobileActiveCategory]}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    );
                  })()}
                  <div>
                    <h3 className="font-bold text-gray-900">{mobileActiveCategory}</h3>
                    <p className="text-xs text-gray-500">{subCategories[mobileActiveCategory].items.length} subcategories</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileActiveCategory(null)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {subCategories[mobileActiveCategory].items.map((item, index) => (
                  <Link
                    key={index}
                    to={`/category/${mobileActiveCategory}/${item}`}
                    onClick={() => setMobileActiveCategory(null)}
                  >
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${categoryColors[mobileActiveCategory]}`}></div>
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to={`/category/${mobileActiveCategory}`}
                onClick={() => setMobileActiveCategory(null)}
              >
                <button className="w-full py-3 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-semibold flex items-center justify-center gap-2">
                  View All {mobileActiveCategory}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryMegaMenu;
