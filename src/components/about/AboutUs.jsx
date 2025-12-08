import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Home,
  ChevronRight,
  Target,
  Users,
  Award,
  ShieldCheck,
  TrendingUp,
  Heart,
  Globe,
  Zap,
  CheckCircle2,
  Star,
  Store,
  Package,
  ShoppingCart,
} from "lucide-react";

const stats = [
  { icon: Store, value: "2,500+", label: "Verified Vendors", color: "from-blue-500 to-indigo-600" },
  { icon: Package, value: "100K+", label: "Active Products", color: "from-purple-500 to-pink-600" },
  { icon: Users, value: "50K+", label: "Happy Customers", color: "from-orange-500 to-red-500" },
  { icon: ShoppingCart, value: "200K+", label: "Orders Delivered", color: "from-green-500 to-emerald-600" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Security",
    description: "We ensure all vendors are verified and all transactions are secure. Your data and payments are protected with industry-leading security measures.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "We partner with reliable shipping providers to ensure your orders arrive quickly and safely. Most orders ship within 24 hours.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction is our priority. Our dedicated support team is available 24/7 to help with any questions or concerns.",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "We carefully vet all vendors and products to ensure you receive only the highest quality items. Quality is never compromised.",
  },
];

const team = [
  { name: "Ahmed Al Mansouri", role: "CEO & Founder", image: "/assets/sample-image.webp" },
  { name: "Sarah Johnson", role: "CTO", image: "/assets/sample-image.webp" },
  { name: "Mohammed Hassan", role: "Head of Operations", image: "/assets/sample-image.webp" },
  { name: "Fatima Ali", role: "Head of Customer Success", image: "/assets/sample-image.webp" },
];

const milestones = [
  { year: "2020", title: "Platform Launch", description: "Started with 50 vendors and 1,000 products" },
  { year: "2021", title: "10K Customers", description: "Reached 10,000 happy customers milestone" },
  { year: "2022", title: "1,000 Vendors", description: "Expanded to 1,000 verified vendors" },
  { year: "2023", title: "50K Products", description: "Catalog grew to 50,000+ products" },
  { year: "2024", title: "Market Leader", description: "Became the #1 multi-vendor marketplace" },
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
    transition: { duration: 0.5 },
  },
};

const AboutUs = () => {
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
            <ChevronRight className="w-4 h-4 rotate-[-90deg]" />
            <span className="text-gray-900 font-medium">About Us</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-[#1790d7] to-[#4db3e8] py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">About Us</h1>
            <p className="text-white/90 text-lg lg:text-xl max-w-3xl mx-auto">
              We're building the future of e-commerce by connecting customers with trusted vendors worldwide.
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 lg:p-12 mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-[#1790d7]" />
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
          </div>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Our mission is to create the world's most trusted multi-vendor marketplace, where customers can discover
            quality products from verified vendors, and vendors can grow their businesses with confidence. We're committed
            to providing an exceptional shopping experience with fast shipping, secure payments, and outstanding customer service.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We believe in transparency, quality, and building long-term relationships with both our customers and vendors.
            Every decision we make is driven by our core values and our commitment to excellence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${stat.color} mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-500">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 text-lg">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] rounded-xl">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-gray-600 text-lg">Key milestones in our growth</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1790d7] to-[#4db3e8]"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  <div className="absolute left-6 w-4 h-4 bg-[#1790d7] rounded-full border-4 border-white shadow-lg"></div>
                  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-2xl font-bold text-[#1790d7]">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-gray-900">{milestone.title}</h3>
                    </div>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-gray-600 text-lg">The people behind our success</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[#1790d7] to-[#4db3e8] rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] rounded-2xl p-8 lg:p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Join Us on Our Journey</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Whether you're a customer looking for quality products or a vendor wanting to grow your business,
            we'd love to have you be part of our community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/vendors"
              className="px-6 py-3 bg-white text-[#1790d7] rounded-xl font-semibold hover:bg-gray-100 transition-all"
            >
              Become a Vendor
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-xl font-semibold hover:bg-white/20 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;

