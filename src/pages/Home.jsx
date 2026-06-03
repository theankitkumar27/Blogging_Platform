import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
// import { allPosts, categories } from "../data/Posts";

// const featuredPost = allPosts[0];
// const recentPosts = allPosts.slice(1, 4);

export default function Home() {

    const [allBlog, setAllBlog] = useState([]);
    const featuredPost = allBlog[0];
    const recentPosts = allBlog.slice(1, 4);

     const getAllblog = async () => {
        try {
            const res = await axios.get(
                `http://localhost:8000/api/blogs/allBlogs`,
                { withCredentials: true }
            );

            if (res.data.success) {
                setAllBlog(res.data.blogs);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getAllblog();
    }, []);

if (!featuredPost) {
  return <div className="text-white text-center mt-20">Loading...</div>;
}



  return (
    <main className="bg-[#0f0e0e] min-h-screen text-white">

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-block bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
            Welcome to Inkwell
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Ideas worth{" "}
            <span className="text-amber-400 italic">reading.</span>
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Thoughtful long-form writing from independent voices. No ads, no noise — just stories that matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Link to="/blogs"
              className="px-7 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-colors text-sm">
              Explore Articles
            </Link>
            <Link to="/login"
              className="px-7 py-3 bg-[#1c1a1a] hover:bg-[#242222] text-white border border-[#2e2c2c] font-semibold rounded-full transition-colors text-sm">
              Start Writing
            </Link>
          </div>
        </div>

        {/* Featured Post */}
        <Link to={`/blog/${featuredPost._id}`} className="relative rounded-2xl overflow-hidden group cursor-pointer block">
          <img
            src={featuredPost.thumbnail}
            alt={featuredPost.title}
            className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <span className="inline-block bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
              {featuredPost.category}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black leading-tight mb-3 max-w-2xl"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              {featuredPost.title}
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base max-w-xl mb-4 line-clamp-2">
              {featuredPost.subtitle}
            </p>
            <div className="flex items-center gap-4 text-zinc-400 text-xs">
              <span className="text-white font-semibold">{featuredPost.author.name}</span>
              <span>·</span>
              <span>12/04/25</span>
              <span>·</span>
              <span>just now</span>
            </div>
          </div>
        </Link>
      </section>

      {/* Categories */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                i === 0
                  ? "bg-amber-500 text-black"
                  : "bg-[#1c1a1a] text-zinc-400 hover:text-white border border-[#2e2c2c]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section> */}

      {/* Recent Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h3 className="text-xl font-bold text-zinc-200 mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}>
          Recent Stories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <Link
              to={`/blog/${post._id}`}
              key={post._id}
              className="bg-[#141212] border border-[#1e1c1c] rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-300 group cursor-pointer block"
            >
              <div className="overflow-hidden h-48">
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <h3 className="text-white font-bold text-lg mt-2 mb-2 leading-snug group-hover:text-amber-400 transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {post.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {post.subtitle}
                </p>
                <div className="flex items-center justify-between text-xs text-zinc-600">
                  <span className="text-zinc-400 font-medium">{post.author.name}</span>
                  <span>just now · 12 min read</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/blogs"
            className="inline-block px-8 py-3 bg-[#1c1a1a] hover:bg-[#242222] text-white border border-[#2e2c2c] font-semibold rounded-full transition-colors text-sm">
            View All Articles →
          </Link>
        </div>
      </section>
    </main>
  );
}