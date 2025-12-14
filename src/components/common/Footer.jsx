import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  Apple,
  PlayCircle,
  Heart,
  Shield,
  BadgeCheck,
} from "lucide-react";
import useApiQuery from "../../hooks/useApiQuery";
import { getFooterSettings } from "../../services/websettingsService";
import { imageURL } from "../../api/axiosInstance";

const quickLinks = [
  { name: "About Us", link: "/about" },
  { name: "How It Works", link: "/" },
  { name: "Become a Vendor", link: "/vendors" },
  { name: "Contact Us", link: "/contact" },
  { name: "FAQs", link: "/contact" },
  { name: "Blog", link: "/blogs" },
];

const categories = [
  { name: "Electronics", link: "/category/Electronics" },
  { name: "Fashion", link: "/category/Fashion" },
  { name: "Home & Living", link: "/category/Furniture" },
  { name: "Beauty & Health", link: "/category/Other" },
  { name: "Sports & Outdoors", link: "/category/Sports" },
  { name: "Books & Media", link: "/category/Education" },
];

const support = [
  { name: "Help Center", link: "/" },
  { name: "Returns & Refunds", link: "/" },
  { name: "Vendor Guide", link: "/" },
  { name: "Buyer Guide", link: "/" },
  { name: "Shipping Info", link: "/" },
  { name: "Track Order", link: "/" },
];

const Footer = () => {
  // Fetch footer data from API
  const { data: footerResponse, isLoading } = useApiQuery(
    ["footer"],
    async () => {
      const res = await getFooterSettings();
      return res?.data || {};
    },
    {
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );

  const footerData = useMemo(() => {
    if (!footerResponse) return null;
    return footerResponse?.data || footerResponse;
  }, [footerResponse]);

  // Get logo image
  const logoSrc = useMemo(() => {
    if (!footerData?.logo) return null;
    return footerData.logo.startsWith("http")
      ? footerData.logo
      : `${imageURL}${footerData.logo}`;
  }, [footerData]);

  // Get social links
  const socialLinks = useMemo(() => {
    if (!footerData?.socialLinks) return [];
    const links = [];
    const socialMap = {
      facebook: { icon: Facebook, color: "hover:bg-blue-600" },
      twitter: { icon: Twitter, color: "hover:bg-sky-500" },
      instagram: { icon: Instagram, color: "hover:bg-pink-600" },
      youtube: { icon: Youtube, color: "hover:bg-red-600" },
    };
    
    Object.keys(footerData.socialLinks).forEach((key) => {
      if (footerData.socialLinks[key] && socialMap[key]) {
        links.push({
          ...socialMap[key],
          link: footerData.socialLinks[key],
        });
      }
    });
    return links;
  }, [footerData]);

  // Get contact info
  const contact = footerData?.contact || {};

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            {logoSrc && (
              <Link to="/" className="inline-block mb-4">
                <img src={logoSrc} alt="logo" className="w-40 h-12 object-contain" />
              </Link>
            )}
            {footerData?.about && (
              <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
                {footerData.about}
              </p>
            )}

            <div className="flex flex-col gap-3 mb-6">
              {contact.address && (
                <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <div className="p-2 bg-white/5 rounded-lg">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{contact.address}</span>
                </div>
              )}
              {contact.location && (
                <a
                  href={contact.location}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <div className="p-2 bg-white/5 rounded-lg">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-sm">View Location</span>
                </a>
              )}
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <div className="p-2 bg-white/5 rounded-lg">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{contact.phone}</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <div className="p-2 bg-white/5 rounded-lg">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{contact.email}</span>
                </a>
              )}
              {contact.support_hours && (
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="p-2 bg-white/5 rounded-lg">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="text-sm">{contact.support_hours} Hours Support</span>
                </div>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2.5 bg-white/5 rounded-lg text-gray-400 hover:text-white ${social.color} transition-all duration-300`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-[#4db3e8]" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-[#4db3e8]" />
              Categories
            </h3>
            <ul className="space-y-3">
              {categories.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-[#4db3e8]" />
              Support
            </h3>
            <ul className="space-y-3">
              {support.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ChevronRight className="w-5 h-5 text-[#4db3e8]" />
              For Vendors
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/vendors"
                  className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                  Browse Vendors
                </Link>
              </li>
              <li>
                <Link
                  to="/vendors"
                  className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                  Become a Vendor
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-200 text-sm flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-[#4db3e8]"></span>
                  Vendor Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <span className="text-gray-400 text-sm">Download Our App:</span>
              <div className="flex gap-3">
                <a href="#" className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <Apple className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400">Download on</p>
                    <p className="text-sm font-medium">App Store</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                  <PlayCircle className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400">Get it on</p>
                    <p className="text-sm font-medium">Google Play</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <BadgeCheck className="w-4 h-4 text-green-500" />
                <span>Verified Vendors</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Shield className="w-4 h-4 text-blue-500" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Heart className="w-4 h-4 text-red-500" />
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              { `© ${new Date().getFullYear()} Demarket. All rights reserved.`}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <Link to="/" className="text-gray-500 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/" className="text-gray-500 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/" className="text-gray-500 hover:text-white text-sm transition-colors">
                Cookie Policy
              </Link>
              <Link to="/" className="text-gray-500 hover:text-white text-sm transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
