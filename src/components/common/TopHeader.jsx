import {
  BadgeCheck,
  ShieldCheck,
  MessageCircle,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Music2,
  Globe,
  ChevronDown,
} from "lucide-react";

const TopHeader = () => {
  return (
    <div className="bg-gradient-to-r from-[#1790d7] to-[#4db3e8] w-full text-sm relative overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-center py-2.5 px-4 lg:px-8 gap-3 md:gap-0 relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          <span className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 group cursor-pointer">
            <div className="p-1 bg-green-500/20 rounded-md group-hover:bg-green-500/30 transition-colors">
              <BadgeCheck size={14} strokeWidth={1.5} className="text-green-400" />
            </div>
            <span className="font-medium">50K+ Verified Sellers</span>
          </span>

          <span className="hidden md:block w-px h-4 bg-white/30" />

          <span className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 group cursor-pointer">
            <div className="p-1 bg-blue-500/20 rounded-md group-hover:bg-blue-500/30 transition-colors">
              <ShieldCheck size={14} strokeWidth={1.5} className="text-blue-400" />
            </div>
            <span className="font-medium">Safe Transactions</span>
          </span>

          <span className="hidden md:block w-px h-4 bg-white/30" />

          <span className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 group cursor-pointer">
            <div className="p-1 bg-purple-500/20 rounded-md group-hover:bg-purple-500/30 transition-colors">
              <MessageCircle size={14} strokeWidth={1.5} className="text-purple-400" />
            </div>
            <span className="font-medium">Direct Chat with Sellers</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+971501234567" className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors">
              <Phone size={14} strokeWidth={1.5} />
              <span>+971 50 123 4567</span>
            </a>

            <span className="w-px h-4 bg-white/30" />

            <div className="flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer transition-colors">
              <MapPin size={14} strokeWidth={1.5} />
              <span>Dubai, UAE</span>
              <ChevronDown size={12} />
            </div>

            <span className="w-px h-4 bg-white/30" />

            <div className="flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer transition-colors">
              <Globe size={14} strokeWidth={1.5} />
              <span>EN</span>
              <ChevronDown size={12} />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span className="w-px h-4 bg-white/30" />
            <div className="flex gap-2">
              {[
                { icon: Facebook, color: "hover:text-blue-400", link: "#" },
                { icon: Twitter, color: "hover:text-sky-400", link: "#" },
                { icon: Instagram, color: "hover:text-pink-400", link: "#" },
                { icon: Music2, color: "hover:text-white", link: "#" },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className={`text-white/60 ${item.color} transition-all duration-300 hover:scale-110 p-1.5 rounded-md bg-white/5 hover:bg-white/10`}
                >
                  <item.icon size={14} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sm:hidden border-t border-white/10 py-2">
        <div className="flex justify-center items-center gap-4">
          <a href="tel:+971501234567" className="flex items-center gap-1.5 text-white/70 text-xs">
            <Phone size={12} />
            <span>+971 50 123 4567</span>
          </a>
          <span className="w-px h-3 bg-white/30" />
          <div className="flex gap-2">
            {[Facebook, Twitter, Instagram, Music2].map((Icon, index) => (
              <button
                key={index}
                className="text-white/60 hover:text-white transition-colors p-1"
              >
                <Icon size={14} strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
