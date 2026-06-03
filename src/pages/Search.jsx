import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useLocation } from "react-router-dom";
const Search = () => {
   const location = useLocation();
   const query = new URLSearchParams(location.search).get("query") || "";
    const [allBlog, setAllBlog] = useState([]);

    // 🔍 Search filter
    const filtered = allBlog.filter((post) =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.category.toLowerCase().includes(query.toLowerCase())
    );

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

                {/* Header */}
                <div className="mb-10">
                    <h1
                        className="text-4xl sm:text-5xl font-black mb-3"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        All Articles
                    </h1>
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

                                    <h2
                                        className="text-white font-bold text-lg mt-2 mb-2 leading-snug group-hover:text-amber-400 transition-colors"
                                        style={{ fontFamily: "'Playfair Display', serif" }}
                                    >
                                        {post.title}
                                    </h2>

                                    <p className="text-zinc-500 text-sm line-clamp-2 mb-4 flex-1">
                                        {post.subtitle}
                                    </p>

                                    <div className="flex items-center justify-between text-xs text-zinc-600 pt-3 border-t border-[#1e1c1c]">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full overflow-hidden bg-amber-500/20">
                                                {post?.author?.photoUrl && (
                                                    <img
                                                        src={post.author.photoUrl}
                                                        alt="author"
                                                        className="w-full h-full object-cover"
                                                    />
                                                )}
                                            </div>
                                            <span className="text-zinc-400 font-medium">
                                                {post.author.name}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 text-zinc-600">
                        <p className="text-4xl mb-3">📭</p>
                        <p className="text-lg">No matching articles found.</p>
                    </div>
                )}
            </div>
        </main>
    );
}

export default Search
