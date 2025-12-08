import { useState } from "react";
import { useNavigate } from "react-router-dom";



const RecentBlogs = () => {
  const navigate = useNavigate();

  
  const blogs = [
    {
      id: 1,
      blog_name: "Dummy Blog 1",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 1",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-1",
    },
    {
      id: 2,
      blog_name: "Dummy Blog 2",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 2",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-2",
    },
    {
      id: 3,
      blog_name: "Dummy Blog 3",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 3",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-3",
    },
    {
      id: 4,
      blog_name: "Dummy Blog 4",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 4",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-4",
    },
    {
      id: 5,
      blog_name: "Dummy Blog 5",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 5",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-5",
    },
    {
      id: 6,
      blog_name: "Dummy Blog 6",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 6",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-6",
    },
    {
      id: 7,
      blog_name: "Dummy Blog 7",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 7",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-7",
    },
    {
      id: 8,
      blog_name: "Dummy Blog 8",
      blog_image: "https://media.istockphoto.com/id/922745190/photo/blogging-blog-concepts-ideas-with-worktable.jpg?s=612x612&w=0&k=20&c=xR2vOmtg-N6Lo6_I269SoM5PXEVRxlgvKxXUBMeMC_A=",
      author: "Author 8",
      author_image: "https://img.freepik.com/premium-vector/business-man-avatar-profile_1133257-2431.jpg?semt=ais_hybrid&w=740&q=80",
      created_at: new Date().toISOString(),
      blog_discription: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum repellendus, eos quae, facilis iure eaque laboriosam eveniet quisquam veniam autem laborum nobis in ratione pariatur fugit culpa ducimus labore mollitia!",
      slug: "dummy-blog-8",
    },
  ];

  const [showMore, setShowMore] = useState(false);

  const stripHtml = (html) => html;

  const featured = blogs[0];
  const smallBlogs = blogs.slice(1, 4);
  const extraBlogs = blogs.slice(4);

  const visibleExtraBlogs = showMore ? extraBlogs : extraBlogs.slice(0, 3);

  return (
    <section className="py-10 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-center mb-20">
        Recent Blogs
      </h2>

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
                  {featured.author} • {new Date(featured.created_at).toLocaleDateString("en-GB").replaceAll("/", "-")}
                </p>
              </div>

              <p className="text-gray-600 text-base leading-relaxed mb-4">
                {stripHtml(featured.blog_discription).slice(0, 240)}...
              </p>

              <button
                onClick={() => navigate(`/blog/${featured.slug}`)}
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
                    {blog.author} • {new Date(blog.created_at).toLocaleDateString("en-GB").replaceAll("/", "-")}
                  </p>
                </div>

                <p className="text-gray-600 text-xs mt-2 leading-snug">
                  {stripHtml(blog.blog_discription).slice(0, 40)}...
                </p>

                <button
                  onClick={() => navigate(`/blog/${blog.slug}`)}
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
              <img
                src={blog.blog_image}
                className="h-48 w-full object-cover"
              />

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
                    {blog.author} • {new Date(blog.created_at).toLocaleDateString("en-GB").replaceAll("/", "-")}
                  </p>
                </div>

                <p className="text-gray-600 text-sm leading-snug">
                  {stripHtml(blog.blog_discription).slice(0, 80)}...
                </p>

                <button
                  onClick={() => navigate(`/blog/${blog.slug}`)}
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


