import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  Package,
  CreditCard,
  User,
  Settings,
  LogOut,
  Search,
  Bell,
  ShoppingCart,
  Star,
  Truck,
  RotateCcw,
  MessageSquare,
  History,
  MapPin,
  Phone,
  Mail,
  Edit,
  Eye,
  X,
  CheckCircle,
  Clock,
  ArrowRight,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import { updateUser } from "../services/usersService";
import useApiMutation from "../hooks/useApiMutation";
import useApiQuery from "../hooks/useApiQuery";
import { getOrders } from "../services/ordersService";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { imageURL } from "../api/axiosInstance";

const CustomerPanel = () => {
  const { user, logout, refresh } = useAuth();
  const { getCartCount } = useCart();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    storeName: user?.storeName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    image: user?.image || user?.avatar || "",
  });

  // Update profileData when user changes
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user?.name || "",
        storeName: user?.storeName || "",
        email: user?.email || "",
        phone: user?.phone || "",
        address: user?.address || "",
        image: user?.image || user?.avatar || "",
      });
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const updateProfileMutation = useApiMutation(
    (data) => updateUser(user?.id, data),
    {
      successMessage: "Profile updated successfully!",
      onSuccess: async () => {
        // Refresh user data after successful update
        const updatedUser = await refresh();
        if (updatedUser) {
          setProfileData({
            name: updatedUser?.name || "",
            storeName: updatedUser?.storeName || "",
            email: updatedUser?.email || "",
            phone: updatedUser?.phone || "",
            address: updatedUser?.address || "",
            image: updatedUser?.image || updatedUser?.avatar || "",
          });
        }
      },
    }
  );

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    updateProfileMutation.mutate(profileData);
  };

  // Fetch customer orders
  const { data: ordersResponse, isLoading: ordersLoading } = useApiQuery(
    ["customer-orders"],
    () => getOrders({ customer: true }), // Filter orders for current customer
    {
      enabled: !!user && user.role !== "vendor",
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );

  // Extract orders from API response
  const orders = ordersResponse?.data?.data || ordersResponse?.data || ordersResponse || [];

  // Calculate stats from real data
  const totalOrders = orders.length || 0;
  const wishlistCount = wishlistItems.length || 0;
  const pendingOrders = orders.filter(order => {
    const status = order.status || "";
    return status.toLowerCase() === "pending" || status.toLowerCase() === "processing";
  }).length || 0;
  const totalSpent = orders.reduce((total, order) => {
    const orderTotal = order.total || order.total_bill || order.amount || 0;
    return total + parseFloat(orderTotal);
  }, 0);

  const stats = [
    { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingBag, color: "from-blue-500 to-cyan-500" },
    { label: "Wishlist Items", value: wishlistCount.toString(), icon: Heart, color: "from-pink-500 to-rose-500" },
    { label: "Pending Orders", value: pendingOrders.toString(), icon: Clock, color: "from-amber-500 to-orange-500" },
    { label: "Total Spent", value: `$${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: CreditCard, color: "from-green-500 to-emerald-500" },
  ];

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: User },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "payments", label: "Payment Methods", icon: CreditCard },
    { id: "reviews", label: "My Reviews", icon: Star },
    { id: "settings", label: "Profile", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/" className="text-2xl font-bold text-[#1790d7]">Demarket</Link>
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent border-none outline-none text-sm w-64"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <ShoppingCart className="w-5 h-5 text-gray-600" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#1790d7] text-white text-xs rounded-full flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0) || "U"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{user?.name || "Customer"}</h3>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {activeTab === "dashboard" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((stat, index) => {
                      const Icon = stat.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white`}
                        >
                          <Icon className="w-8 h-8 mb-3 opacity-90" />
                          <p className="text-3xl font-bold mb-1">{stat.value}</p>
                          <p className="text-white/80 text-sm">{stat.label}</p>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h3>
                  {ordersLoading ? (
                    <div className="text-center py-8">
                      <div className="w-8 h-8 border-4 border-[#1790d7] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                      <p className="text-gray-500 text-sm">Loading orders...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">No orders yet</p>
                    </div>
                  ) : (
                    <>
                  <div className="space-y-4">
                        {orders.slice(0, 3).map((order) => {
                          const orderDate = order.created_at || order.date || order.order_date;
                          const formattedDate = orderDate ? new Date(orderDate).toLocaleDateString() : "N/A";
                          const productName = order.product?.title || order.product?.name || order.product_name || order.product || "Product";
                          const orderTotal = order.total || order.total_bill || order.amount || 0;
                          const orderStatus = order.status || "Pending";
                          // Get first product image from order items
                          const orderImage = order.items?.[0]?.image || order.image || "/assets/sample-image.webp";
                          const imageSrc = orderImage.startsWith("http") ? orderImage : `${imageURL}${orderImage}`;
                          
                          return (
                      <div key={order.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                              <img src={imageSrc} alt={productName} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                                <h4 className="font-semibold text-gray-900">{productName}</h4>
                                <p className="text-sm text-gray-500">Order #{order.id} • {formattedDate}</p>
                        </div>
                        <div className="text-right">
                                <p className="font-bold text-[#1790d7]">${parseFloat(orderTotal).toFixed(2)}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                                  orderStatus === "Delivered" ? "bg-green-100 text-green-700" :
                                  orderStatus === "Shipped" ? "bg-blue-100 text-blue-700" :
                            "bg-amber-100 text-amber-700"
                          }`}>
                                  {orderStatus}
                          </span>
                        </div>
                            </div>
                          );
                        })}
                      </div>
                      {orders.length > 3 && (
                  <Link
                    to="#"
                    onClick={() => setActiveTab("orders")}
                    className="mt-4 inline-flex items-center gap-2 text-[#1790d7] font-medium hover:underline"
                  >
                    View All Orders <ArrowRight className="w-4 h-4" />
                  </Link>
                      )}
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === "orders" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h2>
                {ordersLoading ? (
                  <div className="text-center py-12">
                    <DotsLoader size="md" />
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No orders found</p>
                  </div>
                ) : (
                <div className="space-y-4">
                    {orders.map((order) => {
                      const orderDate = order.created_at || order.date || order.order_date;
                      const formattedDate = orderDate ? new Date(orderDate).toLocaleDateString() : "N/A";
                      const productName = order.product?.title || order.product?.name || order.product_name || order.product || "Product";
                      const orderTotal = order.total || order.total_bill || order.amount || 0;
                      const orderStatus = order.status || "Pending";
                      // Get first product image from order items
                      const orderImage = order.items?.[0]?.image || order.image || "/assets/sample-image.webp";
                      const imageSrc = orderImage.startsWith("http") ? orderImage : `${imageURL}${orderImage}`;
                      
                      return (
                    <div key={order.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                            <img src={imageSrc} alt={productName} className="w-20 h-20 object-cover rounded-lg" />
                        <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">{productName}</h3>
                              <p className="text-sm text-gray-500">Order #{order.id} • Placed on {formattedDate}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                                  orderStatus === "Delivered" ? "bg-green-100 text-green-700" :
                                  orderStatus === "Shipped" ? "bg-blue-100 text-blue-700" :
                              "bg-amber-100 text-amber-700"
                            }`}>
                                  {orderStatus}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                              <p className="text-xl font-bold text-[#1790d7]">${parseFloat(orderTotal).toFixed(2)}</p>
                          <div className="flex gap-2 mt-2">
                            <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                              View Details
                            </button>
                                {orderStatus === "Delivered" && (
                              <button className="px-3 py-1.5 text-sm bg-[#1790d7] text-white rounded-lg hover:bg-[#0d6fa8]">
                                Reorder
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                      );
                    })}
                </div>
                )}
              </motion.div>
            )}

            {activeTab === "wishlist" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Wishlist</h2>
                {wishlistItems.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Your wishlist is empty</p>
                  </div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {wishlistItems.map((item) => {
                      const imageSrc = item.image?.startsWith("http") ? item.image : `${imageURL}${item.image || ""}`;
                      
                      return (
                    <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                          <img 
                            src={imageSrc || "/assets/sample-image.webp"} 
                            alt={item.title || item.product} 
                            className="w-full h-48 object-cover" 
                          />
                      <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2">{item.title || item.product}</h3>
                            <p className="text-xl font-bold text-[#1790d7] mb-3">${parseFloat(item.price || 0).toFixed(2)}</p>
                        <div className="flex gap-2">
                              <Link
                                to={`/product/${item.slug || item.id}`}
                                className="flex-1 px-4 py-2 bg-[#1790d7] text-white rounded-lg hover:bg-[#0d6fa8] transition-colors text-center"
                              >
                                View Product
                              </Link>
                              <button
                                onClick={() => removeFromWishlist(item.id)}
                                className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                              >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                      );
                    })}
                </div>
                )}
              </motion.div>
            )}

            {activeTab === "addresses" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Saved Addresses</h2>
                  <button className="px-4 py-2 bg-[#1790d7] text-white rounded-xl hover:bg-[#0d6fa8] transition-colors">
                    Add New Address
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900">Home</h3>
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Default</span>
                        </div>
                        <p className="text-gray-600">123 Main Street, Dubai, UAE</p>
                        <p className="text-gray-500 text-sm mt-1">+971 50 123 4567</p>
                      </div>
                      <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "payments" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Payment Methods</h2>
                  <button className="px-4 py-2 bg-[#1790d7] text-white rounded-xl hover:bg-[#0d6fa8] transition-colors">
                    Add Payment Method
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <CreditCard className="w-8 h-8 text-gray-400" />
                        <div>
                          <h3 className="font-semibold text-gray-900">**** **** **** 4242</h3>
                          <p className="text-sm text-gray-500">Expires 12/25</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Default</span>
                        <button className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "reviews" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Reviews</h2>
                <div className="text-center py-12">
                  <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">You haven't written any reviews yet</p>
                </div>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    {profileData.image ? (
                      <img
                        src={profileData.image.startsWith("http") ? profileData.image : `${imageURL}${profileData.image}`}
                        alt="Profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 shadow-lg"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#1790d7] to-[#4db3e8] flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                        {user?.name?.charAt(0) || "U"}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                      required
                    />
                  </div>
                  {user?.role === "vendor" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                      <input
                        type="text"
                        value={profileData.storeName}
                        onChange={(e) => setProfileData({ ...profileData, storeName: e.target.value })}
                        placeholder="Enter your store name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="w-4 h-4" />
                      Address
                    </label>
                    <textarea
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      rows={3}
                      placeholder="Enter your address"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={updateProfileMutation.isPending}
                    className="px-6 py-3 bg-[#1790d7] text-white rounded-xl hover:bg-[#0d6fa8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {updateProfileMutation.isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Saving...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerPanel;

