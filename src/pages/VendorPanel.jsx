import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Store,
  Package,
  TrendingUp,
  DollarSign,
  Users,
  Star,
  Settings,
  LogOut,
  Search,
  Bell,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  ShoppingCart,
  MessageSquare,
  FileText,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  X,
  Clock,
  AlertCircle,
  Upload,
  Image as ImageIcon,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import { getVendorProfile, updateVendorProfile, getMyVendorProducts, deleteVendorProduct } from "../services/vendorsService";
import { getOrders } from "../services/ordersService";
import useApiMutation from "../hooks/useApiMutation";
import useApiQuery from "../hooks/useApiQuery";
import { imageURL } from "../api/axiosInstance";

const VendorPanel = () => {
  const { user, logout, refresh } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [profileData, setProfileData] = useState({
    storeName: user?.storeName || user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    image: user?.image || user?.avatar || "",
  });

  // Update profileData when user changes
  useEffect(() => {
    if (user) {
      setProfileData({
        storeName: user?.storeName || user?.name || "",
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

  // Fetch vendor profile (includes stats)
  const { data: vendorProfileResponse, refetch: refetchProfile } = useApiQuery(
    ["vendor-profile"],
    () => getVendorProfile(),
    {
      enabled: !!user && user.role === "vendor",
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );

  // Extract vendor profile data
  const vendorProfile = vendorProfileResponse?.data?.data || vendorProfileResponse?.data || vendorProfileResponse || {};

  // Update profile data when vendor profile is fetched
  useEffect(() => {
    if (vendorProfile && Object.keys(vendorProfile).length > 0) {
      setProfileData({
        storeName: vendorProfile.storeName || vendorProfile.store_name || vendorProfile.name || "",
        email: vendorProfile.email || "",
        phone: vendorProfile.phone || "",
        address: vendorProfile.address || "",
        image: vendorProfile.image || vendorProfile.avatar || "",
      });
    }
  }, [vendorProfile]);

  const updateProfileMutation = useApiMutation(
    (data) => updateVendorProfile(data),
    {
      successMessage: "Profile updated successfully!",
      invalidateKeys: [["vendor-profile"]],
      onSuccess: async () => {
        // Refresh user data and vendor profile after successful update
        await refresh();
        refetchProfile();
      },
    }
  );

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    updateProfileMutation.mutate(profileData);
  };

  // Fetch vendor products
  const { data: productsResponse, isLoading: productsLoading, refetch: refetchProducts } = useApiQuery(
    ["vendor-products"],
    () => getMyVendorProducts(),
    {
      enabled: !!user && user.role === "vendor",
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );

  // Extract products from API response
  const products = productsResponse?.data?.data || productsResponse?.data || productsResponse || [];

  // Delete product mutation
  const deleteProductMutation = useApiMutation(
    (id) => deleteVendorProduct(id),
    {
      successMessage: "Product deleted successfully!",
      invalidateKeys: [["vendor-products"]],
      onSuccess: () => {
        refetchProducts();
      },
    }
  );

  const handleDeleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProductMutation.mutate(productId);
    }
  };

  // Fetch vendor orders
  const { data: ordersResponse, isLoading: ordersLoading, refetch: refetchOrders } = useApiQuery(
    ["vendor-orders"],
    () => getOrders({ vendor: true }), // Filter orders for current vendor
    {
      enabled: !!user && user.role === "vendor",
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );

  // Extract orders from API response
  const orders = ordersResponse?.data?.data || ordersResponse?.data || ordersResponse || [];

  // Calculate stats from API data
  const totalProducts = products.length || 0;
  const totalSales = vendorProfile.totalSales || vendorProfile.total_sales || 0;
  const totalOrders = orders.length || vendorProfile.totalOrders || vendorProfile.total_orders || 0;
  const storeRating = vendorProfile.storeRating || vendorProfile.store_rating || vendorProfile.rating || "0.0";

  // Format total sales
  const formattedSales = typeof totalSales === 'number' 
    ? `$${totalSales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : totalSales || "$0.00";

  const stats = [
    { label: "Total Products", value: totalProducts.toString(), icon: Package, color: "from-blue-500 to-cyan-500" },
    { label: "Total Sales", value: formattedSales, icon: DollarSign, color: "from-green-500 to-emerald-500" },
    { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingCart, color: "from-purple-500 to-pink-500" },
    { label: "Store Rating", value: parseFloat(storeRating).toFixed(1), icon: Star, color: "from-amber-500 to-orange-500" },
  ];

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "reviews", label: "Reviews", icon: Star },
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
              <div className="w-10 h-10 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0) || "V"}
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
                  {user?.name?.charAt(0) || "V"}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{user?.storeName || user?.name || "Vendor"}</h3>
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
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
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

                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h3>
                    {ordersLoading ? (
                      <div className="text-center py-8">
                        <DotsLoader size="sm" />
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-center py-8">
                        <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-500 text-sm">No orders yet</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {orders.slice(0, 3).map((order) => {
                          const orderDate = order.created_at || order.date || order.order_date;
                          const formattedDate = orderDate ? new Date(orderDate).toLocaleDateString() : "N/A";
                          const customerName = order.customer?.name || order.customer_name || order.customer || "Customer";
                          const productName = order.product?.title || order.product?.name || order.product_name || order.product || "Product";
                          const orderTotal = order.total || order.total_bill || order.amount || 0;
                          const orderStatus = order.status || "Pending";
                          
                          return (
                            <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                              <div>
                                <p className="font-semibold text-gray-900">{productName}</p>
                                <p className="text-sm text-gray-500">{customerName} • {formattedDate}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-[#1790d7]">${parseFloat(orderTotal).toFixed(2)}</p>
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  orderStatus === "Shipped" || orderStatus === "Delivered" ? "bg-green-100 text-green-700" :
                                  orderStatus === "Processing" ? "bg-blue-100 text-blue-700" :
                                  "bg-amber-100 text-amber-700"
                                }`}>
                                  {orderStatus}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Low Stock Alert</h3>
                    {productsLoading ? (
                      <div className="text-center py-8">
                        <DotsLoader size="sm" />
                      </div>
                    ) : products.filter(p => (p.stock || 0) < 10).length === 0 ? (
                      <div className="text-center py-8">
                        <CheckCircle className="w-12 h-12 text-green-300 mx-auto mb-2" />
                        <p className="text-gray-500 text-sm">All products are well stocked</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {products.filter(p => (p.stock || 0) < 10).slice(0, 5).map((product) => {
                          const productImage = product.thumbnail || product.image || product.image_url;
                          const imageSrc = productImage
                            ? productImage.startsWith("http")
                              ? productImage
                              : `${imageURL}${productImage}`
                            : "/assets/sample-image.webp";
                          const productName = product.title || product.name || "Product";
                          const stock = product.stock || 0;
                          
                          return (
                            <div key={product.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                              <img src={imageSrc} alt={productName} className="w-12 h-12 object-cover rounded-lg" />
                              <div className="flex-1">
                                <p className="font-semibold text-gray-900">{productName}</p>
                                <p className="text-sm text-red-600">Only {stock} left in stock</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "products" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">My Products</h2>
                  <button className="px-4 py-2 bg-[#1790d7] text-white rounded-xl hover:bg-[#0d6fa8] transition-colors flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add Product
                  </button>
                </div>
                {productsLoading ? (
                  <div className="text-center py-12">
                    <DotsLoader size="md" />
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No products found. Add your first product!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {products.map((product) => {
                      const productImage = product.thumbnail || product.image || product.image_url;
                      const imageSrc = productImage
                        ? productImage.startsWith("http")
                          ? productImage
                          : `${imageURL}${productImage}`
                        : "/assets/sample-image.webp";
                      const stock = product.stock || 0;
                      const status = stock > 0 ? "Active" : "Out of Stock";
                      
                      return (
                        <div key={product.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center gap-4">
                            <img src={imageSrc} alt={product.title || product.name} className="w-20 h-20 object-cover rounded-lg" />
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">{product.title || product.name}</h3>
                              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                <span>Price: <span className="font-semibold text-[#1790d7]">${parseFloat(product.price || 0).toFixed(2)}</span></span>
                                <span>Stock: <span className={stock === 0 ? "text-red-600 font-semibold" : ""}>{stock}</span></span>
                                {product.sold && <span>Sales: {product.sold}</span>}
                              </div>
                              <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full ${
                                status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                              }`}>
                                {status}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50" title="Edit">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50" title="View">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                disabled={deleteProductMutation.isPending}
                                className="p-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 disabled:opacity-50"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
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

            {activeTab === "orders" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Orders Management</h2>
                {ordersLoading ? (
                  <div className="text-center py-12">
                    <DotsLoader size="md" />
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No orders found</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const orderDate = order.created_at || order.date || order.order_date;
                      const formattedDate = orderDate ? new Date(orderDate).toLocaleDateString() : "N/A";
                      const customerName = order.customer?.name || order.customer_name || order.customer || "Customer";
                      const productName = order.product?.title || order.product?.name || order.product_name || order.product || "Product";
                      const orderTotal = order.total || order.total_bill || order.amount || 0;
                      const orderStatus = order.status || "Pending";
                      
                      return (
                        <div key={order.id} className="border border-gray-200 rounded-xl p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900">{productName}</h3>
                              <p className="text-sm text-gray-500">Order #{order.id} • {customerName} • {formattedDate}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-[#1790d7]">${parseFloat(orderTotal).toFixed(2)}</p>
                              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                                orderStatus === "Shipped" || orderStatus === "Delivered" ? "bg-green-100 text-green-700" :
                                orderStatus === "Processing" ? "bg-blue-100 text-blue-700" :
                                "bg-amber-100 text-amber-700"
                              }`}>
                                {orderStatus}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <button className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                              View Details
                            </button>
                            {(orderStatus === "Pending" || orderStatus === "pending") && (
                              <button className="px-4 py-2 text-sm bg-[#1790d7] text-white rounded-lg hover:bg-[#0d6fa8]">
                                Process Order
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "analytics" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Sales Analytics</h2>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Analytics dashboard coming soon</p>
                </div>
              </motion.div>
            )}

            {activeTab === "messages" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Messages</h2>
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No new messages</p>
                </div>
              </motion.div>
            )}

            {activeTab === "reviews" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Reviews</h2>
                <div className="text-center py-12">
                  <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No reviews yet</p>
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
                        {(profileData.storeName || user?.storeName || user?.name || "V").charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                    <input
                      type="text"
                      value={profileData.storeName}
                      onChange={(e) => setProfileData({ ...profileData, storeName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                      required
                    />
                  </div>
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
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Address
                    </label>
                    <textarea
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      rows={3}
                      placeholder="Enter your store address"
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

export default VendorPanel;

