import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { blogs } from "./blogsData";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const found = blogs.find((b) => b.slug === slug);
    setBlog(found);
  }, [slug]);

  if (!blog)
    return (
      <h2 className="p-16 text-center text-2xl font-semibold">Blog not found</h2>
    );

  return (
    <section className="py-10 px-6 md:px-12 max-w-5xl mx-auto">
      <img
        src={blog.blog_image}
        className="w-full h-[350px] object-cover rounded-xl mb-10"
      />

      <h1 className="text-3xl font-bold text-primary mb-4">
        {blog.blog_name}
      </h1>

      <div className="flex items-center gap-3 mb-6">
        <img
          src={blog.author_image}
          className="w-10 h-10 rounded-full object-cover"
        />
        <p className="text-gray-500 text-sm">
          {blog.author} •{" "}
          {new Date(blog.created_at)
            .toLocaleDateString("en-GB")
            .replaceAll("/", "-")}
        </p>
      </div>

      <p className="text-gray-600 text-base leading-relaxed">
        {blog.blog_discription}
      </p>
    </section>
  );
};

export default BlogDetail;
