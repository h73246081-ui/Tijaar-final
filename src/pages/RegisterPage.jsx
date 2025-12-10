import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Phone,
  CheckCircle,
  Shield,
  Zap,
  TrendingUp,
  Check,
  Store,
  ShoppingBag,
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import { useSnackbar } from "../context/SnackbarContext";

const RegisterPage = () => {
  const { register } = useAuth();
  const { showError } = useSnackbar();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userRole, setUserRole] = useState("customer"); 
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    storeName: "",
    agreeToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
      role: userRole,
        store_name: userRole === "vendor" ? formData.storeName : undefined,
        password: formData.password,
        password_confirmation: formData.confirmPassword
      };
      const data = await register(payload);
      const role = data?.user?.role || userRole;
      if (role === "vendor") {
        navigate("/vendor/dashboard");
      } else {
        navigate("/customer/dashboard");
      }
    } catch (err) {
      // Errors are handled by axios interceptor and shown in snackbar
    } finally {
      setSubmitting(false);
    }
  };

  const passwordStrength = () => {
    const { password } = formData;
    if (password.length === 0) return { strength: 0, text: "", color: "" };
    if (password.length < 6) return { strength: 25, text: "Weak", color: "bg-red-500" };
    if (password.length < 8) return { strength: 50, text: "Fair", color: "bg-yellow-500" };
    if (password.length < 10 && /[A-Z]/.test(password) && /[0-9]/.test(password))
      return { strength: 75, text: "Good", color: "bg-blue-500" };
    if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password))
      return { strength: 100, text: "Strong", color: "bg-green-500" };
    return { strength: 50, text: "Fair", color: "bg-yellow-500" };
  };

  const customerBenefits = [
    { icon: ShoppingBag, title: "Shop Safely", desc: "Buy from verified vendors" },
    { icon: Shield, title: "Buyer Protection", desc: "Secure payments & returns" },
    { icon: Zap, title: "Fast Delivery", desc: "Quick shipping options" },
  ];

  const vendorBenefits = [
    { icon: Store, title: "Sell Products", desc: "List unlimited products" },
    { icon: TrendingUp, title: "Grow Business", desc: "Reach millions of customers" },
    { icon: Shield, title: "Verified Status", desc: "Build trust with buyers" },
  ];

  const benefits = userRole === "customer" ? customerBenefits : vendorBenefits;

  const { strength, text, color } = passwordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#4db3e8] to-[#1790d7] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 left-10 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
          
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-2xl font-black text-[#1790d7]">4</span>
              </div>
              <span className="text-3xl font-bold">Demarket</span>
            </Link>

            <h1 className="text-4xl font-bold mb-4">
              {userRole === "customer" ? "Start Shopping" : "Start Selling"}
            </h1>
            <p className="text-white/80 text-lg mb-12 max-w-md">
              {userRole === "customer"
                ? "Create an account to shop from verified vendors. Fast shipping and secure payments."
                : "Create a vendor account to sell your products. Reach millions of customers."}
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{benefit.title}</h3>
                    <p className="text-white/70">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-white/20 flex items-center justify-center text-sm font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-semibold">50,000+ Users</p>
                  <p className="text-white/70 text-sm">Joined this month</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-amber-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
                <span className="text-white ml-2">4.9/5 Rating</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md py-8"
        >
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] rounded-xl flex items-center justify-center">
                <span className="text-xl font-black text-white">4</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">Demarket</span>
            </Link>
          </div>

          <div className="text-center lg:text-left mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
            <p className="text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-[#1790d7] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>


          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">I want to register as:</label>
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setUserRole("customer")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userRole === "customer"
                    ? "border-[#1790d7] bg-[#1790d7]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <ShoppingBag className={`w-6 h-6 mx-auto mb-2 ${userRole === "customer" ? "text-[#1790d7]" : "text-gray-400"}`} />
                <p className={`font-semibold ${userRole === "customer" ? "text-[#1790d7]" : "text-gray-600"}`}>Customer</p>
                <p className="text-xs text-gray-500 mt-1">Shop & Buy</p>
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setUserRole("vendor")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userRole === "vendor"
                    ? "border-[#1790d7] bg-[#1790d7]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Store className={`w-6 h-6 mx-auto mb-2 ${userRole === "vendor" ? "text-[#1790d7]" : "text-gray-400"}`} />
                <p className={`font-semibold ${userRole === "vendor" ? "text-[#1790d7]" : "text-gray-600"}`}>Vendor</p>
                <p className="text-xs text-gray-500 mt-1">Sell Products</p>
              </motion.button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-gray-400 text-sm">or register with email</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+971 XX XXX XXXX"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] transition-all"
                  required
                />
              </div>
            </div>

            {userRole === "vendor" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                <div className="relative">
                  <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="storeName"
                    value={formData.storeName}
                    onChange={handleChange}
                    placeholder="Enter your store name"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] transition-all"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Password strength</span>
                    <span className={`text-xs font-medium ${strength >= 75 ? 'text-green-600' : strength >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {text}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${strength}%` }}
                      className={`h-full ${color} rounded-full`}
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1790d7]/20 focus:border-[#1790d7] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">Passwords do not match</p>
                )}
                {formData.confirmPassword && formData.password === formData.confirmPassword && formData.password.length > 0 && (
                  <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Passwords match
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="w-4 h-4 mt-1 rounded border-gray-300 text-[#1790d7] focus:ring-[#1790d7]"
                required
              />
              <label className="text-sm text-gray-600">
                I agree to the{" "}
                <Link to="/" className="text-[#1790d7] hover:underline">Terms of Service</Link>
                {" "}and{" "}
                <Link to="/" className="text-[#1790d7] hover:underline">Privacy Policy</Link>
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={
                formData.password !== formData.confirmPassword ||
                !formData.agreeToTerms ||
                submitting
              }
              className="w-full py-4 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Creating..." : "Create Account"}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </form>

          <div className="mt-8 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Secure Registration</p>
                <p className="text-xs text-gray-500 mt-1">
                  Your information is protected with industry-standard encryption
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;

