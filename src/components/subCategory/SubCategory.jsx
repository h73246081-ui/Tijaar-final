import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { subCategories } from "../../data/Subcategories";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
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
  ChevronRight,
  Home,
  SlidersHorizontal,
  X,
  Store,
  Clock,
  Heart,
  Grid3X3,
  List,
  ChevronDown,
  Search,
  Star,
  BadgeCheck,
  Calendar,
  Tag,
  Truck,
  Shield,
  Sparkles,
  TrendingUp,
  Eye,
  ShoppingCart,
  Share2,
} from "lucide-react";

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

const conditions = ["All", "New", "Refurbished", "Pre-owned"];
const sortOptions = ["Newest First", "Price: Low to High", "Price: High to Low", "Best Rated", "Most Popular", "Most Reviews"];
const dateRanges = ["Any Time", "Last 24 Hours", "Last 7 Days", "Last 30 Days", "Last 3 Months", "Last 6 Months", "Last Year"];
const deliveryOptions = ["All", "Free Shipping", "Express Delivery", "Standard Delivery"];
const stockStatus = ["All", "In Stock", "Low Stock", "Out of Stock"];
const ratings = ["All", "4+ Stars", "4.5+ Stars", "5 Stars"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const SubCategory = () => {
  const { name } = useParams();
  const category = subCategories[name];
  const Icon = categoryIcons[name] || MoreHorizontal;

  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [selectedCondition, setSelectedCondition] = useState("All");
  const [sortBy, setSortBy] = useState("Newest First");
  const [dateRange, setDateRange] = useState("Any Time");
  const [delivery, setDelivery] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [verifiedVendors, setVerifiedVendors] = useState(false);
  const [freeShipping, setFreeShipping] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const [dateRangeStart, setDateRangeStart] = useState("");
  const [dateRangeEnd, setDateRangeEnd] = useState("");

  if (!category)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Category not found</h2>
          <Link to="/all-categories" className="text-[#1790d7] hover:underline">
            Browse all categories
          </Link>
        </motion.div>
      </div>
    );

  const clearFilters = () => {
    setPriceRange({ min: "", max: "" });
    setSelectedCondition("All");
    setDateRange("Any Time");
    setDelivery("All");
    setStockFilter("All");
    setRatingFilter("All");
    setVerifiedVendors(false);
    setFreeShipping(false);
    setOnSale(false);
    setDateRangeStart("");
    setDateRangeEnd("");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#1790d7] transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/all-categories" className="hover:text-[#1790d7] transition-colors">
              Categories
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{name}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className={`bg-gradient-to-r ${categoryColors[name]} py-8 lg:py-12`}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-white">{name}</h1>
                <p className="text-white/80 mt-1">
                  {category.items.length} subcategories • {category.products.length * 200}+ ads
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <div className="relative flex-1 md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={`Search in ${name}...`}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/90 backdrop-blur-sm rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Browse Subcategories</h2>
            <Link
              to={`/category/${name}`}
              className="text-sm text-[#1790d7] hover:underline flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedSubcategory("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedSubcategory === "all"
                  ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white shadow-lg shadow-indigo-500/25"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              All {name}
            </motion.button>
        {category.items.map((sub, index) => (
              <motion.div
            key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
              >
                <Link to={`/category/${name}/${sub}`}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSubcategory(sub)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedSubcategory === sub
                        ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white shadow-lg shadow-indigo-500/25"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {sub}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:block w-72 shrink-0"
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-[#1790d7]" />
                Filters
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Price Range
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7]"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Condition
                  </label>
                  <div className="space-y-2">
                    {conditions.map((condition) => (
                      <label key={condition} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="condition"
                          checked={selectedCondition === condition}
                          onChange={() => setSelectedCondition(condition)}
                          className="w-4 h-4 text-[#1790d7] focus:ring-[#1790d7]"
                        />
                        <span className="text-sm text-gray-700">{condition}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Shipping Option
                  </label>
                  <select
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] bg-white"
                  >
                    {deliveryOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Stock Status
                  </label>
                  <select
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] bg-white"
                  >
                    {stockStatus.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Rating
                  </label>
                  <select
                    value={ratingFilter}
                    onChange={(e) => setRatingFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] bg-white"
                  >
                    {ratings.map((rating) => (
                      <option key={rating} value={rating}>{rating}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Vendor & Product Type
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={verifiedVendors}
                        onChange={(e) => setVerifiedVendors(e.target.checked)}
                        className="w-4 h-4 text-[#1790d7] rounded focus:ring-[#1790d7]"
                      />
                      <span className="text-sm text-gray-700">Verified Vendors</span>
                      <BadgeCheck className="w-4 h-4 text-blue-500" />
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={freeShipping}
                        onChange={(e) => setFreeShipping(e.target.checked)}
                        className="w-4 h-4 text-[#1790d7] rounded focus:ring-[#1790d7]"
                      />
                      <span className="text-sm text-gray-700">Free Shipping</span>
                      <Truck className="w-4 h-4 text-green-500" />
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onSale}
                        onChange={(e) => setOnSale(e.target.checked)}
                        className="w-4 h-4 text-[#1790d7] rounded focus:ring-[#1790d7]"
                      />
                      <span className="text-sm text-gray-700">On Sale</span>
                      <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-xs rounded">Sale</span>
                    </label>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2.5 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    Apply Filters
                  </motion.button>
                  
                  <button
                    onClick={clearFilters}
                    className="w-full py-2.5 text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6"
            >
              <p className="text-gray-600 text-sm">
                Showing <span className="font-semibold text-gray-900">{category.products.length * 10}</span> results
                {selectedSubcategory !== "all" && (
                  <span> in <span className="text-[#1790d7] font-medium">{selectedSubcategory}</span></span>
                )}
              </p>
              
              <div className="flex items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </motion.button>
                
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none pl-4 pr-10 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] cursor-pointer"
                  >
                    {sortOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-[#1790d7] text-white" : "text-gray-500 hover:bg-gray-100"}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-[#1790d7] text-white" : "text-gray-500 hover:bg-gray-100"}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            {viewMode === "grid" ? (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
              >
                {[...category.products, ...category.products].map((product, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <ProductCard product={product} categoryColor={categoryColors[name]} index={index} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {[...category.products, ...category.products].map((product, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <ProductListCard product={product} categoryColor={categoryColors[name]} />
                  </motion.div>
                ))}
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 flex justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-[#1790d7] hover:text-[#1790d7] transition-all"
              >
                Load More Results
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-[#1790d7]" />
                    Filters
                  </h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Price Range</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7]"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="number"
                        placeholder="Max"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Condition</label>
                    <div className="space-y-2">
                      {conditions.map((condition) => (
                        <label key={condition} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="condition-mobile"
                            checked={selectedCondition === condition}
                            onChange={() => setSelectedCondition(condition)}
                            className="w-4 h-4 text-[#1790d7] focus:ring-[#1790d7]"
                          />
                          <span className="text-sm text-gray-700">{condition}</span>
                        </label>
                      ))}
                    </div>
                  </div>
{/* aa
 */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Shipping Option</label>
                    <select
                      value={delivery}
                      onChange={(e) => setDelivery(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] bg-white"
                    >
                      {deliveryOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Stock Status</label>
                    <select
                      value={stockFilter}
                      onChange={(e) => setStockFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] bg-white"
                    >
                      {stockStatus.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Rating</label>
                    <select
                      value={ratingFilter}
                      onChange={(e) => setRatingFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] bg-white"
                    >
                      {ratings.map((rating) => (
                        <option key={rating} value={rating}>{rating}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Vendor & Product Type</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={verifiedVendors}
                          onChange={(e) => setVerifiedVendors(e.target.checked)}
                          className="w-4 h-4 text-[#1790d7] rounded focus:ring-[#1790d7]"
                        />
                        <span className="text-sm text-gray-700">Verified Vendors</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={freeShipping}
                          onChange={(e) => setFreeShipping(e.target.checked)}
                          className="w-4 h-4 text-[#1790d7] rounded focus:ring-[#1790d7]"
                        />
                        <span className="text-sm text-gray-700">Free Shipping</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={onSale}
                          onChange={(e) => setOnSale(e.target.checked)}
                          className="w-4 h-4 text-[#1790d7] rounded focus:ring-[#1790d7]"
                        />
                        <span className="text-sm text-gray-700">On Sale</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <button
                      onClick={() => setShowFilters(false)}
                      className="w-full py-3 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-medium"
                    >
                      Apply Filters
                    </button>
                    <button
                      onClick={clearFilters}
                      className="w-full py-3 text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductCard = ({ product, categoryColor, index }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id || product.title.replace(/\s+/g, '-').toLowerCase(),
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      vendor: product.vendor || "TechStore Pro",
    });
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id || product.title.replace(/\s+/g, '-').toLowerCase());
    } else {
      addToWishlist({
        id: product.id || product.title.replace(/\s+/g, '-').toLowerCase(),
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        vendor: product.vendor || "TechStore Pro",
      });
    }
  };

  return (
    <Link to={`/product/${product.id || product.title.replace(/\s+/g, '-').toLowerCase()}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group cursor-pointer"
      >
        <div className="relative">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <motion.button
              onClick={handleWishlistToggle}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full shadow-md hover:bg-white transition-all ${
                isWishlisted ? "bg-red-500 text-white" : "bg-white/90 backdrop-blur-sm text-gray-600"
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
            </motion.button>
            <motion.button
              onClick={(e) => e.preventDefault()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all"
            >
              <Share2 className="w-4 h-4 text-gray-600" />
            </motion.button>
          </div>
          {product.tags?.[0] && (
            <span className={`absolute top-3 left-3 px-3 py-1 bg-gradient-to-r ${categoryColor} text-white text-xs font-medium rounded-full`}>
              {product.tags[0]}
            </span>
          )}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              4.8 ({120 + index * 15})
            </span>
            <span className="flex items-center gap-1 bg-green-600/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs">
              <Truck className="w-3 h-3" />
              Free Ship
            </span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-[#1790d7] transition-colors">
              {product.title}
            </h3>
            <div className="flex items-center gap-1 text-amber-500 shrink-0">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-xs font-medium">4.8</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
            <Store className="w-4 h-4" />
            <span>TechStore Pro</span>
            <BadgeCheck className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-gray-400">•</span>
            <Truck className="w-3.5 h-3.5 text-green-500" />
            <span className="text-xs text-green-600">Free Shipping</span>
          </div>

          <p className="text-gray-500 text-sm line-clamp-2 mb-4">
            {product.description}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <span className="text-xl font-bold text-[#1790d7]">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 ml-2 line-through">${product.originalPrice}</span>
              )}
            </div>
            <motion.button
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm">Add to Cart</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

const ProductListCard = ({ product, categoryColor }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id || product.title.replace(/\s+/g, '-').toLowerCase(),
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      vendor: product.vendor || "TechStore Pro",
    });
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id || product.title.replace(/\s+/g, '-').toLowerCase());
    } else {
      addToWishlist({
        id: product.id || product.title.replace(/\s+/g, '-').toLowerCase(),
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        vendor: product.vendor || "TechStore Pro",
      });
    }
  };

  return (
    <Link to={`/product/${product.id || product.title.replace(/\s+/g, '-').toLowerCase()}`}>
      <motion.div
        whileHover={{ x: 5 }}
        className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg border border-gray-100 transition-all duration-300 flex gap-4 p-4 cursor-pointer"
      >
        <div className="relative w-40 h-32 shrink-0">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover rounded-xl"
          />
          {product.tags?.[0] && (
            <span className={`absolute top-2 left-2 px-2 py-0.5 bg-gradient-to-r ${categoryColor} text-white text-xs font-medium rounded-full`}>
              {product.tags[0]}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-semibold text-gray-900 line-clamp-1 hover:text-[#1790d7] transition-colors">{product.title}</h3>
              <motion.button
                onClick={handleWishlistToggle}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-1.5 rounded-full transition-colors shrink-0 ${
                  isWishlisted ? "bg-red-50 text-red-500" : "hover:bg-gray-100 text-gray-400"
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
              </motion.button>
            </div>
            
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
              <span className="flex items-center gap-1">
                <Store className="w-3.5 h-3.5" />
                TechStore Pro
              </span>
              <BadgeCheck className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs text-gray-400">•</span>
              <span className="flex items-center gap-1 text-green-600">
                <Truck className="w-3.5 h-3.5" />
                Free Shipping
              </span>
            </div>

            <p className="text-gray-500 text-sm line-clamp-1">{product.description}</p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-bold text-[#1790d7]">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 ml-2 line-through">${product.originalPrice}</span>
              )}
            </div>
            <motion.button
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-3 py-2 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all flex items-center gap-1"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Add to Cart</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default SubCategory;
