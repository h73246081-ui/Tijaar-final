import React, { useState } from "react";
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
} from "lucide-react";
import useAuth from "../hooks/useAuth";

const VendorPanel = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // Mock data
  const products = [
    { id: 1, name: "Wireless Bluetooth Earbuds", price: 129.99, stock: 45, sales: 1250, status: "Active", image: "/assets/sample-image.webp" },
    { id: 2, name: "Smart Watch Pro", price: 299.99, stock: 23, sales: 567, status: "Active", image: "/assets/sample-image.webp" },
    { id: 3, name: "Laptop Stand Premium", price: 49.99, stock: 0, sales: 156, status: "Out of Stock", image: "/assets/sample-image.webp" },
    { id: 4, name: "USB-C Fast Charger", price: 19.99, stock: 89, sales: 189, status: "Active", image: "/assets/sample-image.webp" },
  ];

  const orders = [
    { id: 1, customer: "John Customer", product: "Wireless Bluetooth Earbuds", total: 129.99, status: "Pending", date: "2024-01-22" },
    { id: 2, customer: "Sarah User", product: "Smart Watch Pro", total: 299.99, status: "Processing", date: "2024-01-21" },
    { id: 3, customer: "Ali R.", product: "USB-C Fast Charger", total: 19.99, status: "Shipped", date: "2024-01-20" },
  ];

  const stats = [
    { label: "Total Products", value: "125", icon: Package, color: "from-blue-500 to-cyan-500" },
    { label: "Total Sales", value: "$45,230", icon: DollarSign, color: "from-green-500 to-emerald-500" },
    { label: "Total Orders", value: "234", icon: ShoppingCart, color: "from-purple-500 to-pink-500" },
    { label: "Store Rating", value: "4.8", icon: Star, color: "from-amber-500 to-orange-500" },
  ];

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "settings", label: "Settings", icon: Settings },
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
                    <div className="space-y-3">
                      {orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <div>
                            <p className="font-semibold text-gray-900">{order.product}</p>
                            <p className="text-sm text-gray-500">{order.customer} • {order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#1790d7]">${order.total}</p>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              order.status === "Shipped" ? "bg-green-100 text-green-700" :
                              order.status === "Processing" ? "bg-blue-100 text-blue-700" :
                              "bg-amber-100 text-amber-700"
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Low Stock Alert</h3>
                    <div className="space-y-3">
                      {products.filter(p => p.stock < 10).map((product) => (
                        <div key={product.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                          <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{product.name}</p>
                            <p className="text-sm text-red-600">Only {product.stock} left in stock</p>
                          </div>
                        </div>
                      ))}
                    </div>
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
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4">
                        <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{product.name}</h3>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                            <span>Price: <span className="font-semibold text-[#1790d7]">${product.price}</span></span>
                            <span>Stock: <span className={product.stock === 0 ? "text-red-600 font-semibold" : ""}>{product.stock}</span></span>
                            <span>Sales: {product.sales}</span>
                          </div>
                          <span className={`inline-block mt-2 text-xs px-3 py-1 rounded-full ${
                            product.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}>
                            {product.status}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "orders" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Orders Management</h2>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{order.product}</h3>
                          <p className="text-sm text-gray-500">Order #{order.id} • {order.customer} • {order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-[#1790d7]">${order.total}</p>
                          <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                            order.status === "Shipped" ? "bg-green-100 text-green-700" :
                            order.status === "Processing" ? "bg-blue-100 text-blue-700" :
                            "bg-amber-100 text-amber-700"
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                          View Details
                        </button>
                        {order.status === "Pending" && (
                          <button className="px-4 py-2 text-sm bg-[#1790d7] text-white rounded-lg hover:bg-[#0d6fa8]">
                            Process Order
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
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
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Store Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                    <input
                      type="text"
                      defaultValue={user?.storeName || user?.name}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue={user?.phone}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20"
                    />
                  </div>
                  <button className="px-6 py-3 bg-[#1790d7] text-white rounded-xl hover:bg-[#0d6fa8] transition-colors">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorPanel;

