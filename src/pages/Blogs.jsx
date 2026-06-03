import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import { allPosts, categories } from "../data/Posts.js";
import axios from "axios";

export default function Blogs() {
    const [activeCategory, setActiveCategory] = useState("All");
    //   const [sortBy, setSortBy] = useState("newest");
    const [search, setSearch] = useState("");

    const [allBlog, setAllBlog] = useState([]);
    console.log(allBlog)

    const categories = [
        "All",
        "Technology",
        "Design",
        "Culture",
        "Science",
        "Travel",
        "Web Development",
    ];
    const filtered = allBlog.filter((p) => {
        const matchCategory =
            activeCategory === "All" || p.category === activeCategory;

        const matchSearch =
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.category.toLowerCase().includes(search.toLowerCase());

        return matchCategory && matchSearch;
    });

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


    return (
        <main className="bg-[#0f0e0e] min-h-screen text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">

                <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    {/* Left: Title */}
                    <h1
                        className="text-4xl sm:text-5xl font-black"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        All Articles
                    </h1>

                    {/* Right: Search */}
                    <input
                        type="text"
                        placeholder="Search blogs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:w-80 px-4 py-2 rounded-full bg-[#1c1a1a] border border-[#2e2c2c] text-zinc-300 focus:outline-none focus:border-amber-500"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
                    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 flex-1">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                                    ? "bg-amber-500 text-black"
                                    : "bg-[#1c1a1a] text-zinc-400 hover:text-white border border-[#2e2c2c]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    {/* <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#1c1a1a] text-zinc-300 text-sm border border-[#2e2c2c] px-4 py-2 rounded-full focus:outline-none focus:border-amber-500 cursor-pointer flex-shrink-0"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select> */}
                </div>

                {/* Post Grid */}
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((post) => (
                            <Link
                                to={`/blog/${post._id}`}
                                key={post._id}
                                className="bg-[#141212] border border-[#1e1c1c] rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-300 group cursor-pointer flex flex-col"
                            >
                                <div className="overflow-hidden h-48">
                                    <img
                                        src={post.thumbnail}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">
                                        {post.category}
                                    </span>
                                    <h2 className="text-white font-bold text-lg mt-2 mb-2 leading-snug group-hover:text-amber-400 transition-colors"
                                        style={{ fontFamily: "'Playfair Display', serif" }}>
                                        {post.title}
                                    </h2>
                                    <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
                                        {post.subtitle}
                                    </p>
                                    <div className="flex items-center justify-between text-xs text-zinc-600 pt-3 border-t border-[#1e1c1c]">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full overflow-hidden bg-amber-500/20 flex items-center justify-center text-amber-400 text-xs font-bold">
                                                {post?.author?.photoUrl && (
                                                    <img
                                                        src={post.author.photoUrl}
                                                        alt="author"
                                                        className="w-full h-full object-cover"
                                                    />
                                                )}
                                            </div>
                                            <span className="text-zinc-400 font-medium">{post.author.name}</span>
                                        </div>
                                        {/* <span>{post.readTime} · {post.date}</span> */}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 text-zinc-600">
                        <p className="text-4xl mb-3">📭</p>
                        <p className="text-lg">No articles in this category yet.</p>
                    </div>
                )}

                {/* Write CTA */}
                <div className="mt-16 bg-gradient-to-br from-[#1a1710] to-[#151210] border border-amber-500/20 rounded-2xl p-8 sm:p-12 text-center">
                    <h3 className="text-2xl sm:text-3xl font-black mb-3"
                        style={{ fontFamily: "'Playfair Display', serif" }}>
                        Have something to say?
                    </h3>
                    <p className="text-zinc-400 mb-6 max-w-md mx-auto text-sm">
                        Join thousands of writers sharing their perspectives on Inkwell. Free to start, always independent.
                    </p>
                    <button className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-colors text-sm">
                        Start Writing Today
                    </button>
                </div>
            </div>
        </main>
    );
}