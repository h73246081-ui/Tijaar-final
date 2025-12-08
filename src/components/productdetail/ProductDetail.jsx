import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Zoom, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/zoom";
import {
  Heart,
  Share2,
  Store,
  Clock,
  Eye,
  Phone,
  MessageCircle,
  Mail,
  Home,
  Star,
  BadgeCheck,
  Shield,
  Flag,
  Bookmark,
  Calendar,
  Tag,
  Package,
  Truck,
  CheckCircle2,
  Info,
  Facebook,
  Twitter,
  Copy,
  Printer,
  User,
  MessageSquare,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Bell,
  ShoppingCart,
  Video,
  Camera,
  ThumbsUp,
  AlertCircle,
  Send,
  ChevronDown,
  ChevronUp,
  Users,
  Award,
  Zap,
  ShieldCheck,
  History,
  FileText,
  DollarSign,
  Percent,
  Gift,
  Headphones,
  RotateCcw,
  Play,
  X,
  Plus,
  Minus,
  Check,
  Box,
  CreditCard,
  RefreshCcw,
} from "lucide-react";

const productImages = [
  "/assets/sample-image.webp",
  "/assets/sample-image.webp",
  "/assets/sample-image.webp",
  "/assets/sample-image.webp",
  "/assets/sample-image.webp",
];

const productData = {
  id: 1,
  title: "Wireless Bluetooth Earbuds Pro - Premium Sound Quality",
  price: 129.99,
  originalPrice: 199.99,
  condition: "New",
  category: "Electronics",
  subcategory: "Audio & Headphones",
  brand: "TechSound",
  sku: "TS-WBEP-001",
  stock: 45,
  inStock: true,
  listedDate: "3 days ago",
  views: 2450,
  favorites: 156,
  currentViewers: 8,
  rating: 4.8,
  reviews: 324,
  sold: 1250,
  description: `Experience premium sound quality with our Wireless Bluetooth Earbuds Pro. These cutting-edge earbuds deliver crystal-clear audio with active noise cancellation and a comfortable fit for all-day wear.

Key Features:
• Active Noise Cancellation (ANC) technology
• 30-hour total battery life (10h earbuds + 20h case)
• IPX7 waterproof rating
• Touch controls for music and calls
• Wireless charging case included
• Bluetooth 5.3 for stable connection
• Premium sound drivers (10mm)
• Comfortable ergonomic design
• Voice assistant support
• Quick charge: 10 minutes = 2 hours playback

Perfect for workouts, commuting, or daily use. Includes multiple ear tip sizes for the perfect fit.`,
  specifications: [
    { label: "Brand", value: "TechSound" },
    { label: "Model", value: "WBEP Pro" },
    { label: "Connectivity", value: "Bluetooth 5.3" },
    { label: "Battery Life", value: "10 hours (30h with case)" },
    { label: "Charging", value: "USB-C & Wireless" },
    { label: "Waterproof", value: "IPX7" },
    { label: "Noise Cancellation", value: "Active ANC" },
    { label: "Driver Size", value: "10mm" },
    { label: "Weight", value: "5.2g per earbud" },
    { label: "Color", value: "Matte Black" },
    { label: "Warranty", value: "1 Year" },
    { label: "Compatibility", value: "iOS & Android" },
  ],
  features: [
    "Active Noise Cancellation",
    "Wireless Charging",
    "Waterproof IPX7",
    "Touch Controls",
    "Voice Assistant",
    "Long Battery Life",
    "Premium Sound Quality",
    "Comfortable Fit",
    "Quick Charge",
    "Bluetooth 5.3",
    "Multiple Ear Tips",
    "Carrying Case",
  ],
  shipping: {
    freeShipping: true,
    estimatedDelivery: "2-4 business days",
    shipsFrom: "Dubai, UAE",
    returnPolicy: "30-day return policy",
    warranty: "1 year manufacturer warranty",
  },
  vendor: {
    name: "TechStore Pro",
    storeName: "TechStore Pro Official",
    memberSince: "Jan 2020",
    totalProducts: 1250,
    responseRate: "98%",
    responseTime: "Usually responds within 1 hour",
    verified: true,
    phone: "+971 50 123 4567",
    email: "support@techstorepro.ae",
    rating: 4.9,
    reviews: 1247,
    onTimeDelivery: "98%",
    returnRate: "2.5%",
    storeRating: 4.8,
  },
  tags: ["Best Seller", "Premium", "Verified Vendor", "Free Shipping"],
  priceHistory: [
    { date: "Today", price: 129.99 },
    { date: "1 week ago", price: 149.99 },
    { date: "2 weeks ago", price: 179.99 },
    { date: "1 month ago", price: 199.99 },
  ],
  variants: {
    color: ["Matte Black", "Pearl White", "Space Gray"],
    size: null, // Not applicable for earbuds
    storage: ["32GB", "64GB", "128GB", "256GB"],
    material: null, // Not applicable for earbuds
  },
};

const reviews = [
  { id: 1, user: "Mohammed K.", rating: 5, date: "1 week ago", comment: "Excellent product! The sound quality is amazing and the battery life is exactly as advertised. Fast shipping from TechStore Pro. Highly recommend!", helpful: 45, verified: true },
  { id: 2, user: "Sarah L.", rating: 5, date: "2 weeks ago", comment: "Love these earbuds! The noise cancellation works perfectly. Comfortable for long listening sessions. Great value for money.", helpful: 32, verified: true },
  { id: 3, user: "James P.", rating: 4, date: "1 month ago", comment: "Good quality earbuds overall. Sound is clear and the fit is comfortable. Minor issue with touch controls but overall satisfied.", helpful: 18, verified: false },
];

const questions = [
  { id: 1, user: "Ali R.", date: "3 days ago", question: "Does this come with a warranty?", answer: "Yes, all products come with a 1-year manufacturer warranty. We also offer extended warranty options.", answered: true },
  { id: 2, user: "Fatima M.", date: "5 days ago", question: "What's the return policy?", answer: "We offer a 30-day return policy. If you're not satisfied, you can return the product for a full refund.", answered: true },
  { id: 3, user: "David H.", date: "1 week ago", question: "How long does shipping take?", answer: null, answered: false },
];

const similarProducts = [
  { id: 2, title: "Premium Wireless Headphones", price: 89.99, image: "/assets/sample-image.webp", vendor: "TechStore Pro", rating: 4.7, reviews: 189 },
  { id: 3, title: "Smart Bluetooth Speaker", price: 79.99, image: "/assets/sample-image.webp", vendor: "AudioHub", rating: 4.6, reviews: 234 },
  { id: 4, title: "Noise Cancelling Earbuds", price: 99.99, image: "/assets/sample-image.webp", vendor: "SoundMax", rating: 4.8, reviews: 456 },
  { id: 5, title: "Wireless Gaming Headset", price: 149.99, image: "/assets/sample-image.webp", vendor: "TechStore Pro", rating: 4.9, reviews: 312 },
  { id: 6, title: "True Wireless Earbuds Plus", price: 119.99, image: "/assets/sample-image.webp", vendor: "EarTech", rating: 4.7, reviews: 225 },
  { id: 7, title: "Over-Ear Studio Headphones", price: 199.99, image: "/assets/sample-image.webp", vendor: "AudioStudio", rating: 4.8, reviews: 110 },
  { id: 8, title: "Portable Smart Soundbar", price: 139.99, image: "/assets/sample-image.webp", vendor: "SoundMax", rating: 4.6, reviews: 75 },
  { id: 9, title: "Mini Bluetooth Speaker", price: 49.99, image: "/assets/sample-image.webp", vendor: "TechStore Pro", rating: 4.5, reviews: 320 },
];

const vendorOtherProducts = [
  { id: 6, title: "Smart Watch Pro", price: 299.99, image: "/assets/sample-image.webp", rating: 4.8, reviews: 567 },
  { id: 7, title: "Wireless Charging Pad", price: 29.99, image: "/assets/sample-image.webp", rating: 4.6, reviews: 234 },
  { id: 8, title: "USB-C Fast Charger", price: 19.99, image: "/assets/sample-image.webp", rating: 4.7, reviews: 189 },
  { id: 9, title: "Laptop Stand Premium", price: 49.99, image: "/assets/sample-image.webp", rating: 4.8, reviews: 156 },
  { id: 10, title: "Mechanical Keyboard RGB", price: 89.99, image: "/assets/sample-image.webp", rating: 4.7, reviews: 278 },
  { id: 11, title: "Wireless Mouse", price: 29.99, image: "/assets/sample-image.webp", rating: 4.6, reviews: 134 },
  { id: 12, title: "Smart Watch Series 8", price: 299.99, image: "/assets/sample-image.webp", rating: 4.9, reviews: 567 },
  { id: 13, title: "USB-C Fast Charger", price: 19.99, image: "/assets/sample-image.webp", rating: 4.7, reviews: 189 },
  { id: 14, title: "Laptop Stand Premium", price: 49.99, image: "/assets/sample-image.webp", rating: 4.8, reviews: 156 },
  { id: 15, title: "Mechanical Keyboard RGB", price: 89.99, image: "/assets/sample-image.webp", rating: 4.7, reviews: 278 },
  { id: 16, title: "Wireless Mouse", price: 29.99, image: "/assets/sample-image.webp", rating: 4.6, reviews: 134 },
  { id: 17, title: "Smart Watch Series 8", price: 299.99, image: "/assets/sample-image.webp", rating: 4.9, reviews: 567 },
  { id: 18, title: "USB-C Fast Charger", price: 19.99, image: "/assets/sample-image.webp", rating: 4.7, reviews: 189 },
];

const shoppingTips = [
  "Check product specifications before purchasing",
  "Read customer reviews for real experiences",
  "Verify vendor ratings and return policies",
  "Compare prices with similar products",
  "Contact vendor for any questions before buying",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ProductDetail = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [showPhone, setShowPhone] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showAllSpecs, setShowAllSpecs] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(productData.variants.color ? productData.variants.color[0] : null);
  const [selectedSize, setSelectedSize] = useState(productData.variants.size ? productData.variants.size[0] : null);
  const [selectedStorage, setSelectedStorage] = useState(productData.variants.storage ? productData.variants.storage[0] : null);
  const [selectedMaterial, setSelectedMaterial] = useState(productData.variants.material ? productData.variants.material[0] : null);
  const [newQuestion, setNewQuestion] = useState("");
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [priceAlertEnabled, setPriceAlertEnabled] = useState(false);
  const [expandedReview, setExpandedReview] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);
  
  const shareMenuRef = useRef(null);
  const isWishlisted = isInWishlist(productData.id);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target)) {
        setShowShareMenu(false);
      }
    };

    if (showShareMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showShareMenu]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareMenu(false);
  };

  const handleAddToCart = () => {
    const variants = {
      ...(selectedColor && { color: selectedColor }),
      ...(selectedSize && { size: selectedSize }),
      ...(selectedStorage && { storage: selectedStorage }),
      ...(selectedMaterial && { material: selectedMaterial }),
    };

    addToCart(
      {
        id: productData.id,
        title: productData.title,
        price: productData.price,
        originalPrice: productData.originalPrice,
        image: productImages[0],
        vendor: productData.vendor.storeName,
      },
      quantity,
      variants
    );
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(productData.id);
    } else {
      addToWishlist({
        id: productData.id,
        title: productData.title,
        price: productData.price,
        originalPrice: productData.originalPrice,
        image: productImages[0],
        vendor: productData.vendor.storeName,
      });
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-gray-50 min-h-screen pb-24 lg:pb-8"
    >
      <motion.div variants={itemVariants} className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-[#1790d7] transition-colors flex items-center gap-1 shrink-0">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <Link to="/all-categories" className="hover:text-[#1790d7] transition-colors shrink-0">
              Categories
            </Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <Link to={`/category/${productData.category}`} className="hover:text-[#1790d7] transition-colors shrink-0">
              {productData.category}
            </Link>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <span className="text-gray-900 font-medium truncate">{productData.title}</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-2"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span className="font-medium">{productData.currentViewers} people viewing right now</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>High demand - 89 people saved this</span>
            </span>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="relative">
                <Swiper
                  modules={[Navigation, Thumbs, Zoom]}
                  navigation
                  thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                  zoom={true}
                  onSlideChange={(swiper) => setActiveImageIndex(swiper.activeIndex)}
                  className="product-gallery"
                >
                  {productImages.map((img, index) => (
                    <SwiperSlide key={index}>
                      <div className="swiper-zoom-container">
                        <img src={img} alt={`Product ${index + 1}`} className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover" />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                  {productData.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        tag === "Featured" ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
                          : tag === "Premium" ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white"
                          : "bg-green-500 text-white"
                      }`}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={handleWishlistToggle}
                    className={`p-3 rounded-full shadow-lg transition-all ${isWishlisted ? "bg-red-500 text-white" : "bg-white/90 backdrop-blur-sm text-gray-700"}`}>
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setShowShareMenu(!showShareMenu)}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-gray-700">
                    <Share2 className="w-5 h-5" />
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setShowVideoModal(true)}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-gray-700">
                    <Video className="w-5 h-5" />
                  </motion.button>
                </div>

                <AnimatePresence>
                  {showShareMenu && (
                    <motion.div 
                      ref={shareMenuRef}
                      initial={{ opacity: 0, scale: 0.9, y: 10 }} 
                      animate={{ opacity: 1, scale: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute top-20 right-4 z-20 bg-white rounded-xl shadow-xl border border-gray-100 p-3 w-48">
                      <p className="text-xs text-gray-500 mb-2 font-medium">Share this product</p>
                      <div className="space-y-1">
                        <button onClick={() => setShowShareMenu(false)} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                          <Facebook className="w-4 h-4 text-blue-600" /> Facebook
                        </button>
                        <button onClick={() => setShowShareMenu(false)} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                          <Twitter className="w-4 h-4 text-sky-500" /> Twitter
                        </button>
                        <button onClick={copyToClipboard} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                          <Copy className="w-4 h-4" /> Copy Link
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute bottom-4 left-4 z-10 flex items-center gap-3">
                  <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm">
                    <Eye className="w-4 h-4" /> {productData.views} views
                  </span>
                  <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm">
                    <Camera className="w-4 h-4" /> {productImages.length} photos
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 z-10">
                  <span className="bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm">
                    {activeImageIndex + 1} / {productImages.length}
                  </span>
                </div>
              </div>

              <div className="p-4 border-t border-gray-100">
                <Swiper onSwiper={setThumbsSwiper} spaceBetween={10} slidesPerView={5} watchSlidesProgress={true} className="thumbs-gallery">
                  {productImages.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img src={img} alt={`Thumb ${index + 1}`}
                        className={`w-full h-16 sm:h-20 object-cover rounded-lg cursor-pointer transition-all ${
                          activeImageIndex === index ? "ring-2 ring-[#1790d7] opacity-100" : "opacity-60 hover:opacity-100"
                        }`}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Link to={`/category/${productData.category}`} className="hover:text-[#1790d7]">{productData.category}</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span>{productData.subcategory}</span>
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{productData.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Store className="w-4 h-4" />{productData.vendor.storeName}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />Listed {productData.listedDate}</span>
                    <span className="flex items-center gap-1"><Tag className="w-4 h-4" />{productData.condition}</span>
                    <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-amber-500" />{productData.rating} ({productData.reviews} reviews)</span>
                  </div>
                </div>
                <div className="text-right">
                  {productData.originalPrice > productData.price && (
                    <div className="flex items-center gap-2 justify-end mb-1">
                      <p className="text-gray-400 line-through text-lg">${productData.originalPrice.toLocaleString()}</p>
                      <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-medium rounded">
                        {Math.round((1 - productData.price / productData.originalPrice) * 100)}% OFF
                      </span>
                    </div>
                  )}
                  <p className="text-3xl lg:text-4xl font-bold text-[#1790d7]">${productData.price.toLocaleString()}</p>
                  {productData.inStock ? (
                    <span className="inline-block mt-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">In Stock ({productData.stock} available)</span>
                  ) : (
                    <span className="inline-block mt-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">Out of Stock</span>
                  )}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-100">
                {productData.variants.color && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Color: <span className="text-[#1790d7]">{selectedColor}</span></label>
                    <div className="flex flex-wrap gap-2">
                      {productData.variants.color.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-4 py-2 rounded-lg border-2 transition-all ${
                            selectedColor === color
                              ? "border-[#1790d7] bg-[#1790d7]/5 text-[#1790d7]"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {productData.variants.size && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Size: <span className="text-[#1790d7]">{selectedSize}</span></label>
                    <div className="flex flex-wrap gap-2">
                      {productData.variants.size.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 rounded-lg border-2 transition-all ${
                            selectedSize === size
                              ? "border-[#1790d7] bg-[#1790d7]/5 text-[#1790d7]"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {productData.variants.storage && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Storage: <span className="text-[#1790d7]">{selectedStorage}</span></label>
                    <div className="flex flex-wrap gap-2">
                      {productData.variants.storage.map((storage) => (
                        <button
                          key={storage}
                          onClick={() => setSelectedStorage(storage)}
                          className={`px-4 py-2 rounded-lg border-2 transition-all ${
                            selectedStorage === storage
                              ? "border-[#1790d7] bg-[#1790d7]/5 text-[#1790d7]"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {storage}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {productData.variants.material && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Material: <span className="text-[#1790d7]">{selectedMaterial}</span></label>
                    <div className="flex flex-wrap gap-2">
                      {productData.variants.material.map((material) => (
                        <button
                          key={material}
                          onClick={() => setSelectedMaterial(material)}
                          className={`px-4 py-2 rounded-lg border-2 transition-all ${
                            selectedMaterial === material
                              ? "border-[#1790d7] bg-[#1790d7]/5 text-[#1790d7]"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {material}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-700">Quantity:</label>
                  <div className="flex items-center gap-2 border border-gray-200 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 py-2 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(productData.stock, quantity + 1))}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }} 
                    onClick={handleAddToCart}
                    disabled={!productData.inStock}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                      addedToCart
                        ? "bg-green-500 text-white"
                        : productData.inStock
                        ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white hover:shadow-lg hover:shadow-indigo-500/25"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {addedToCart ? (
                      <>
                        <Check className="w-5 h-5" /> Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-5 h-5" /> Add to Cart
                      </>
                    )}
                </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-[#1790d7] text-[#1790d7] rounded-xl font-semibold hover:bg-[#1790d7]/5 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="hidden sm:inline">Contact Vendor</span>
                </motion.button>
                </div>

                <div className="flex flex-wrap gap-4 pt-2 text-sm text-gray-600">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-green-600" />
                    {productData.shipping.freeShipping ? "Free Shipping" : "Shipping Available"}
                  </span>
                  <span className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-blue-600" />
                    {productData.shipping.returnPolicy}
                  </span>
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-purple-600" />
                    {productData.shipping.warranty}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#1790d7]" /> Shipping & Returns
                </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Truck className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold text-gray-900">Shipping Information</h3>
              </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      {productData.shipping.freeShipping ? "Free shipping on all orders" : "Shipping available"}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      Estimated delivery: {productData.shipping.estimatedDelivery}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      Ships from: {productData.shipping.shipsFrom}
                    </li>
                  </ul>
                      </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <RotateCcw className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">Return Policy</h3>
                      </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      {productData.shipping.returnPolicy}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      Full refund if not satisfied
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      Easy return process
                    </li>
                  </ul>
                      </div>
                    </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-[#1790d7]" /> Description
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className={`text-gray-600 whitespace-pre-line leading-relaxed ${!showFullDescription ? "line-clamp-6" : ""}`}>
                  {productData.description}
                </p>
              </div>
              <button onClick={() => setShowFullDescription(!showFullDescription)} className="mt-4 text-[#1790d7] font-medium hover:underline flex items-center gap-1">
                {showFullDescription ? "Show Less" : "Read More"}
                <ChevronRight className={`w-4 h-4 transition-transform ${showFullDescription ? "rotate-90" : ""}`} />
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-[#1790d7]" /> Specifications
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {(showAllSpecs ? productData.specifications : productData.specifications.slice(0, 9)).map((spec, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }} className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{spec.label}</p>
                    <p className="font-semibold text-gray-900">{spec.value}</p>
                  </motion.div>
                ))}
              </div>
              {productData.specifications.length > 9 && (
                <button onClick={() => setShowAllSpecs(!showAllSpecs)} className="mt-4 text-[#1790d7] font-medium hover:underline flex items-center gap-1">
                  {showAllSpecs ? "Show Less" : `Show All ${productData.specifications.length} Specifications`}
                  <ChevronRight className={`w-4 h-4 transition-transform ${showAllSpecs ? "rotate-90" : ""}`} />
                </button>
              )}
            </motion.div>


            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#1790d7]" /> Reviews & Ratings
                </h2>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`w-5 h-5 ${star <= Math.round(productData.rating) ? "text-amber-500 fill-current" : "text-gray-300"}`} />
                    ))}
                  </div>
                  <span className="font-bold text-gray-900">{productData.rating}</span>
                  <span className="text-gray-500">({productData.reviews} reviews)</span>
                </div>
              </div>

              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <motion.div key={review.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                    className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white font-semibold">
                          {review.user.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-900">{review.user}</p>
                            {review.verified && (
                              <BadgeCheck className="w-4 h-4 text-blue-500" title="Verified Purchase" />
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className={`w-3 h-3 ${star <= review.rating ? "text-amber-500 fill-current" : "text-gray-300"}`} />
                              ))}
                            </div>
                            <span className="text-xs text-gray-500">{review.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-gray-600 text-sm">{review.comment}</p>
                    <div className="mt-2 flex items-center gap-4">
                      <button className="flex items-center gap-1 text-gray-500 text-sm hover:text-[#1790d7]">
                        <ThumbsUp className="w-4 h-4" /> Helpful ({review.helpful})
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <button className="mt-4 w-full py-3 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-all">
                View All {productData.reviews} Reviews
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#1790d7]" /> Questions & Answers
              </h2>

              <div className="mb-6">
                <div className="flex gap-2">
                  <input type="text" value={newQuestion} onChange={(e) => setNewQuestion(e.target.value)} placeholder="Ask a question about this item..."
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7]"
                  />
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-medium">
                    <Send className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              <div className="space-y-4">
                {questions.map((q, index) => (
                  <motion.div key={q.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                    className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <MessageSquare className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{q.question}</p>
                        <p className="text-xs text-gray-500 mt-1">{q.user} • {q.date}</p>
                        {q.answered && (
                          <div className="mt-3 pl-4 border-l-2 border-green-500">
                            <p className="text-gray-600 text-sm">{q.answer}</p>
                            <p className="text-xs text-gray-500 mt-1">Answer from vendor</p>
                          </div>
                        )}
                        {!q.answered && (
                          <p className="mt-2 text-sm text-orange-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" /> Waiting for vendor's response
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Store className="w-5 h-5 text-[#1790d7]" /> Vendor Store Information
              </h2>
              <div className="bg-gradient-to-br from-[#1790d7]/5 to-[#4db3e8]/5 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {productData.vendor.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">{productData.vendor.storeName}</h3>
                      {productData.vendor.verified && <BadgeCheck className="w-5 h-5 text-blue-500" />}
                    </div>
                    <p className="text-sm text-gray-500">Ships from: {productData.shipping.shipsFrom}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs text-gray-500">Store Rating</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-semibold">{productData.vendor.storeRating}</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-xs text-gray-500">On-Time Delivery</p>
                    <p className="font-semibold text-green-600 mt-1">{productData.vendor.onTimeDelivery}</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          <div className="space-y-6">
            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {productData.vendor.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{productData.vendor.storeName}</h3>
                    {productData.vendor.verified && <BadgeCheck className="w-5 h-5 text-blue-500" />}
                  </div>
                  <p className="text-sm text-gray-500">Vendor since {productData.vendor.memberSince}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="font-semibold text-gray-900">{productData.vendor.rating}</span>
                    <span className="text-gray-500 text-sm">({productData.vendor.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-gray-900">{productData.vendor.totalProducts}</p>
                  <p className="text-xs text-gray-500">Products</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-2xl font-bold text-green-600">{productData.vendor.onTimeDelivery}</p>
                  <p className="text-xs text-gray-500">On-Time Delivery</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <p className="text-gray-500 flex items-center gap-2">
                  <Clock className="w-4 h-4" />{productData.vendor.responseTime}
                </p>
                <p className="text-gray-500 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />{productData.vendor.responseRate} response rate
                </p>
                <p className="text-gray-500 flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" />{productData.vendor.returnRate} return rate
                </p>
              </div>

              <div className="space-y-3">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowPhone(!showPhone)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all">
                  <Phone className="w-5 h-5" />{showPhone ? productData.vendor.phone : "Contact Vendor"}
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                  <MessageCircle className="w-5 h-5" />Message Vendor
                </motion.button>
                <Link to={`/vendor/1`}>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all">
                    <Store className="w-5 h-5" />Visit Store
                  </button>
                </Link>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-8 h-8" />
                <div>
                  <h3 className="font-bold text-lg">Buyer Protection</h3>
                  <p className="text-white/80 text-sm">Shop with confidence</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Verified vendor identity</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Secure payment processing</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Money-back guarantee</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> 24/7 customer support</li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-amber-50 rounded-2xl border border-amber-200 p-6">
              <h3 className="font-bold text-amber-800 mb-4 flex items-center gap-2"><Shield className="w-5 h-5" />Shopping Tips</h3>
              <ul className="space-y-3">
                {shoppingTips.map((tip, index) => (
                  <motion.li key={index} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-2 text-sm text-amber-800">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />{tip}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Product Statistics</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2"><Eye className="w-4 h-4" />Total Views</span>
                  <span className="font-semibold text-gray-900">{productData.views}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2"><Heart className="w-4 h-4" />Saved by Users</span>
                  <span className="font-semibold text-gray-900">{productData.favorites}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2"><Users className="w-4 h-4" />Currently Viewing</span>
                  <span className="font-semibold text-green-600">{productData.currentViewers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2"><ShoppingCart className="w-4 h-4" />Units Sold</span>
                  <span className="font-semibold text-gray-900">{productData.sold}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2"><Calendar className="w-4 h-4" />Listed</span>
                  <span className="font-semibold text-gray-900">{productData.listedDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 flex items-center gap-2"><Tag className="w-4 h-4" />SKU</span>
                  <span className="font-semibold text-gray-900">{productData.sku}</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors text-left">
                  <Bookmark className="w-5 h-5" />Save to Favorites
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors text-left">
                  <Share2 className="w-5 h-5" />Share this Product
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors text-left">
                  <Printer className="w-5 h-5" />Print Product Details
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-colors text-left">
                  <History className="w-5 h-5" />View Price History
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors text-left">
                  <Flag className="w-5 h-5" />Report this Product
                </button>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-gray-100 rounded-2xl p-6 text-center">
              <Headphones className="w-10 h-10 text-[#1790d7] mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-1">Need Help?</h3>
              <p className="text-gray-500 text-sm mb-4">Our support team is here 24/7</p>
              <button className="w-full py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-all">
                Contact Support
              </button>
            </motion.div>
          </div>
        </div>

        <div className="space-y-6 mt-8">
          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Store className="w-5 h-5 text-[#1790d7]" /> More from {productData.vendor.storeName}
              </h2>
              <div className="flex items-center gap-2">
                <button className="vendor-products-prev p-2 bg-gray-100 hover:bg-[#1790d7] hover:text-white rounded-full transition-all">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="vendor-products-next p-2 bg-gray-100 hover:bg-[#1790d7] hover:text-white rounded-full transition-all">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={16}
              slidesPerView={2}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              navigation={{
                prevEl: ".vendor-products-prev",
                nextEl: ".vendor-products-next",
              }}
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 5 },
              }}
              className="vendor-products-swiper"
            >
              {vendorOtherProducts.map((item, index) => (
                <SwiperSlide key={item.id}>
                  <Link to={`/product/${item.id}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -3 }}
                      className="bg-gray-50 rounded-xl overflow-hidden group h-full"
                    >
                      <img src={item.image} alt={item.title} className="w-full h-32 object-cover group-hover:scale-105 transition-transform" />
                      <div className="p-3">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-[#1790d7] transition-colors">{item.title}</p>
                        <div className="flex items-center gap-1 mb-2">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          <span className="text-xs text-gray-500">{item.rating} ({item.reviews})</span>
                        </div>
                        <p className="text-base font-bold text-[#1790d7]">${item.price.toLocaleString()}</p>
                      </div>
                    </motion.div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
            <button className="mt-4 w-full py-2 text-[#1790d7] font-medium hover:underline">
              View All {productData.vendor.totalProducts} Products
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1790d7]" /> Similar Products
              </h2>
              <div className="flex items-center gap-2">
                <button className="similar-products-prev p-2 bg-gray-100 hover:bg-[#1790d7] hover:text-white rounded-full transition-all">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="similar-products-next p-2 bg-gray-100 hover:bg-[#1790d7] hover:text-white rounded-full transition-all">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={16}
              slidesPerView={2}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              navigation={{
                prevEl: ".similar-products-prev",
                nextEl: ".similar-products-next",
              }}
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 5 },
              }}
              className="similar-products-swiper"
            >
              {similarProducts.map((product, index) => (
                <SwiperSlide key={product.id}>
                  <Link to={`/product/${product.id}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="bg-gray-50 rounded-xl overflow-hidden group cursor-pointer hover:shadow-lg transition-all h-full"
                    >
                      <div className="relative h-40 overflow-hidden">
                        <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="p-3">
                        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2 group-hover:text-[#1790d7] transition-colors">{product.title}</h3>
                        <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
                          <Store className="w-3 h-3" />{product.vendor}
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
                        </div>
                        <p className="text-[#1790d7] font-bold">${product.price.toLocaleString()}</p>
                      </div>
                    </motion.div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>


      <AnimatePresence>
        {showVideoModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowVideoModal(false)} className="fixed inset-0 bg-black/80 z-50" />
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-black rounded-2xl overflow-hidden z-50">
              <div className="aspect-video flex items-center justify-center">
                <div className="text-center text-white">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Video not available</p>
                  <p className="text-sm opacity-50">Contact vendor for product video</p>
                </div>
              </div>
              <button onClick={() => setShowVideoModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full text-white hover:bg-white/30">
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 lg:hidden z-40">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-[#1790d7]">${productData.price.toLocaleString()}</p>
            {productData.inStock && <span className="text-xs text-green-600">In Stock</span>}
          </div>
          <div className="flex gap-2">
            <motion.button 
              whileTap={{ scale: 0.95 }} 
              onClick={handleAddToCart}
              disabled={!productData.inStock}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold ${
                productData.inStock
                  ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />Add to Cart
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProductDetail;
