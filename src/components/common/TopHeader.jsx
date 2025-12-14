import { BadgeCheck, ShieldCheck, MessageCircle, MapPin, Phone, Facebook, Twitter, Instagram, Music2, Globe, ChevronDown } from "lucide-react";
import useApiQuery from "../../hooks/useApiQuery";
import axiosInstance from "../../api/axiosInstance";

const TopHeader = () => {
  const { data, isLoading, isError } = useApiQuery(
    ["top-header"],
    async () => {
      const res = await axiosInstance.get("/top-header");
      return res?.data || {};
    },
    {
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );

  if (isLoading || isError || !data) {
    return null;
  }

  const stats = Array.isArray(data.stats) ? data.stats : [];

  return (
    <div className="bg-gradient-to-r from-[#1790d7] to-[#4db3e8] w-full text-sm relative overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-center py-2.5 px-4 lg:px-8 gap-3 md:gap-0 relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          <span className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 group cursor-pointer">
            <div className="p-1 bg-green-500/20 rounded-md group-hover:bg-green-500/30 transition-colors">
              <BadgeCheck size={14} strokeWidth={1.5} className="text-green-400" />
            </div>
            <span className="font-medium">{stats[0] || ""}</span>
          </span>

          <span className="hidden md:block w-px h-4 bg-white/30" />

          <span className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 group cursor-pointer">
            <div className="p-1 bg-blue-500/20 rounded-md group-hover:bg-blue-500/30 transition-colors">
              <ShieldCheck size={14} strokeWidth={1.5} className="text-blue-400" />
            </div>
            <span className="font-medium">{stats[1] || ""}</span>
          </span>

          <span className="hidden md:block w-px h-4 bg-white/30" />

          <span className="flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 group cursor-pointer">
            <div className="p-1 bg-purple-500/20 rounded-md group-hover:bg-purple-500/30 transition-colors">
              <MessageCircle size={14} strokeWidth={1.5} className="text-purple-400" />
            </div>
            <span className="font-medium">{stats[2] || ""}</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <a href={`tel:${data.contactPhone}`} className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors">
              <Phone size={14} strokeWidth={1.5} />
              <span>{data.contactPhone}</span>
            </a>

            <span className="w-px h-4 bg-white/30" />

            <div className="flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer transition-colors">
              <MapPin size={14} strokeWidth={1.5} />
              <span>{data.location || ""}</span>
              <ChevronDown size={12} />
            </div>

            <span className="w-px h-4 bg-white/30" />

            <div className="flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer transition-colors">
              <Globe size={14} strokeWidth={1.5} />
              <span>{data.language || ""}</span>
              <ChevronDown size={12} />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span className="w-px h-4 bg-white/30" />
            <div className="flex gap-2">
              {[
                { icon: Facebook, color: "hover:text-blue-400", link: data.socialLinks?.facebook || "" },
                { icon: Twitter, color: "hover:text-sky-400", link: data.socialLinks?.twitter || "" },
                { icon: Instagram, color: "hover:text-pink-400", link: data.socialLinks?.instagram || "" },
                { icon: Music2, color: "hover:text-white", link: data.socialLinks?.music || "" },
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
          <a href={`tel:${data.contactPhone || ""}`} className="flex items-center gap-1.5 text-white/70 text-xs">
            <Phone size={12} />
            <span>{data.contactPhone || ""}</span>
          </a>
          <span className="w-px h-3 bg-white/30" />
          <div className="flex gap-2">
            {[
              { icon: Facebook, link: data.socialLinks?.facebook || "" },
              { icon: Twitter, link: data.socialLinks?.twitter || "" },
              { icon: Instagram, link: data.socialLinks?.instagram || "" },
              { icon: Music2, link: data.socialLinks?.music || "" },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="text-white/60 hover:text-white transition-colors p-1"
              >
                <item.icon size={14} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
