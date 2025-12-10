import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from '/src/assets/logo.png'
import { motion, AnimatePresence } from "framer-motion";
import {
  HomeIcon,
  StoreIcon,
  BookOpenIcon,
  InfoIcon,
  MailIcon,
  HeartIcon,
  ShoppingBag,
  X,
  Menu,
  User,
  ChevronRight,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import CartSidebar from "./CartSidebar";

const navLinks = [
  { name: "Home", path: "/", icon: HomeIcon },
  { name: "Shop", path: "/shop", icon: StoreIcon },
  { name: "Vendors", path: "/vendors", icon: StoreIcon },
  { name: "Blogs", path: "/blogs", icon: BookOpenIcon },
  { name: "About Us", path: "/about", icon: InfoIcon },
  { name: "Contact", path: "/contact", icon: MailIcon },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const { getCartCount, setIsCartOpen } = useCart();
  const { wishlistItems } = useWishlist();
  const cartCount = getCartCount();
  const wishlistCount = wishlistItems.length;

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate("/login");
  };

  const handleAvatarClick = () => {
    if (isAuthenticated) {
      const dashboardPath = user?.role === "vendor" ? "/vendor/dashboard" : "/customer/dashboard";
      navigate(dashboardPath);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-2xl font-bold text-gray-900 hover:scale-105 transition-transform"
        >
          <img src={logo} alt="logo" className="w-32 h-8" />
        </Link>

        <nav className="hidden md:flex space-x-1 lg:space-x-2 text-gray-700 font-medium">
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  isActive ? "bg-[#1790d7]/10 text-[#1790d7]" : "hover:bg-gray-100"
                }`
              }
            >
              <link.icon strokeWidth={1.5} size={18} />
              <span className="text-sm">{link.name}</span>
            </NavLink>
          ))}
          {isAuthenticated && (
            <Link
              to={user?.role === "vendor" ? "/vendor/dashboard" : "/customer/dashboard"}
              className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-100"
            >
              <LayoutDashboard strokeWidth={1.5} size={18} />
              <span className="text-sm">Dashboard</span>
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
          <Link
            to={isAuthenticated ? (user?.role === "customer" ? "/customer/dashboard?tab=wishlist" : "/vendor/dashboard") : "/login"}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HeartIcon strokeWidth={1.5} size={22} className="text-gray-700" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ShoppingBag strokeWidth={1.5} size={22} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#1790d7] text-white text-xs rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <motion.button
                onClick={handleAvatarClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white text-sm font-semibold cursor-pointer hover:shadow-lg transition-all"
                title="Go to Dashboard"
              >
                {user?.name?.charAt(0) || "U"}
              </motion.button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
            >
              <User size={18} />
              <span className="text-sm">Login</span>
            </Link>
          )}
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2"
          >
            <ShoppingBag strokeWidth={1.5} size={22} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#1790d7] text-white text-xs rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? (
              <X size={24} className="text-gray-700" />
            ) : (
              <Menu size={24} className="text-gray-700" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white"
                          : "hover:bg-gray-50 text-gray-700"
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <link.icon strokeWidth={1.5} size={20} />
                      <span className="font-medium">{link.name}</span>
                    </div>
                    <ChevronRight size={18} />
                  </NavLink>
                </motion.div>
              ))}

              {isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                >
                  <Link
                    to={user?.role === "vendor" ? "/vendor/dashboard" : "/customer/dashboard"}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <LayoutDashboard strokeWidth={1.5} size={20} />
                      <span className="font-medium">Dashboard</span>
                    </div>
                    <ChevronRight size={18} />
                  </Link>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navLinks.length + (isAuthenticated ? 1 : 0)) * 0.05 }}
                className="pt-4 border-t border-gray-100 mt-4"
              >
                <div className="flex gap-3">
                  <Link
                    to={isAuthenticated ? (user?.role === "customer" ? "/customer/dashboard?tab=wishlist" : "/vendor/dashboard") : "/login"}
                    onClick={() => setIsOpen(false)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors relative"
                  >
                    <HeartIcon size={18} />
                    <span>Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  {isAuthenticated ? (
                    <button
                      onClick={handleLogout}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white font-medium"
                    >
                      <User size={18} />
                      <span>Login</span>
                    </Link>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CartSidebar />
    </header>
  );
};

export default Navbar;
