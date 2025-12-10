import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { blogs } from "./blogsData";


const RecentBlogs = () => {
  const navigate = useNavigate();



  const [showMore, setShowMore] = useState(false);

  const stripHtml = (html) => html;

  const featured = blogs[0];
  const smallBlogs = blogs.slice(1, 4);
  const extraBlogs = blogs.slice(4);

  const visibleExtraBlogs = showMore ? extraBlogs : extraBlogs.slice(0, 3);

  return (
    <section className="py-10 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-center mb-20">Recent Blogs</h2>

      <div className="flex flex-col lg:flex-row gap-10 max-w-7xl mx-auto">
        {featured && (
          <div className="w-full lg:w-[55%] overflow-hidden ">
            <div className="h-64 w-full overflow-hidden">
              <img
                src={featured.blog_image}
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-semibold text-primary mb-3">
                {featured.blog_name}
              </h3>

              <div className="flex items-center gap-3 mb-3">
                <img
                  src={featured.author_image}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <p className="text-gray-500 text-sm">
                  {featured.author} •{" "}
                  {new Date(featured.created_at)
                    .toLocaleDateString("en-GB")
                    .replaceAll("/", "-")}
                </p>
              </div>

              <p className="text-gray-600 text-base leading-relaxed mb-4">
                {stripHtml(featured.blog_discription).slice(0, 380)}...
              </p>

              <button
                onClick={() =>
                  navigate(`/blog/${featured.slug}`, { state: featured })
                }
                className="mt-3 py-1 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] border border-gray-300 rounded-xl text-white text-xs w-25   cursor-pointer transition"
              >
                Read More
              </button>
            </div>
          </div>
        )}

        <div className="w-full lg:w-[45%] flex flex-col gap-10">
          {smallBlogs.map((blog) => (
            <div key={blog.id} className="flex overflow-hidden transition">
              <div className="w-45 h-38 flex-shrink-0 overflow-hidden">
                <img
                  src={blog.blog_image}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="px-6 flex flex-col justify-between">
                <h3 className="text-base font-semibold text-primary leading-tight">
                  {blog.blog_name}
                </h3>

                <div className="flex items-center gap-2 mt-2">
                  <img
                    src={blog.author_image}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <p className="text-gray-500 text-xs">
                    {blog.author} •{" "}
                    {new Date(blog.created_at)
                      .toLocaleDateString("en-GB")
                      .replaceAll("/", "-")}
                  </p>
                </div>

                <p className="text-gray-600 text-xs mt-2 leading-snug">
                  {stripHtml(blog.blog_discription).slice(0, 40)}...
                </p>

                <button
                  onClick={() => navigate(`/blog/${blog.slug}`, { state: blog })}
                  className="mt-3 py-1 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] border border-gray-300 rounded-xl text-white text-xs w-25  hover:text-white cursor-pointer transition"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {extraBlogs.length > 0 && (
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {visibleExtraBlogs.map((blog) => (
            <div key={blog.id} className="overflow-hidden transition w-[350px]">
              <img src={blog.blog_image} className="h-48 w-full object-cover" />

              <div className="p-5">
                <h3 className="text-lg font-semibold text-primary">
                  {blog.blog_name}
                </h3>

                <div className="flex items-center gap-3 mt-3 mb-3">
                  <img
                    src={blog.author_image}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <p className="text-gray-500 text-xs">
                    {blog.author} •{" "}
                    {new Date(blog.created_at)
                      .toLocaleDateString("en-GB")
                      .replaceAll("/", "-")}
                  </p>
                </div>

                <p className="text-gray-600 text-sm leading-snug">
                  {stripHtml(blog.blog_discription).slice(0, 80)}...
                </p>

                <button
                  onClick={() => navigate(`/blog/${blog.slug}`, { state: blog })}
                  className="mt-4 py-1 border border-gray-300 rounded-xl text-white text-xs w-25  cursor-pointer transition bg-gradient-to-r from-[#1790d7] to-[#4db3e8]"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!showMore && extraBlogs.length > 3 && (
        <div className="text-center mt-10">
          <button
            onClick={() => setShowMore(true)}
            className="py-2 px-6 bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white rounded-lg shadow-md hover:bg-hoverColor cursor-pointer transition"
          >
            Load More Blogs
          </button>
        </div>
      )}
    </section>
  );
};

export default RecentBlogs;
