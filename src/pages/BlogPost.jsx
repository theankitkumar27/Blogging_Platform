import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function BlogPost() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [allBlog, setAllBlog] = useState([]);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const getBlogs = async () => {
            try {
                const res = await axios.get(
                    "http://localhost:8000/api/blogs/allBlogs"
                );

                if (res.data.success) {
                    setAllBlog(res.data.blogs);

                    const found = res.data.blogs.find((b) => b._id === id);
                    setPost(found);
                }
            } catch (error) {
                console.log(error);
            }
        };

        getBlogs();
    }, [id]);

    // ✅ loading
    if (!post) {
        return <div className="text-white text-center mt-20">Loading...</div>;
    }

    // ✅ related blogs
    const related = allBlog
        .filter((b) => b._id !== post._id && b.category === post.category)
        .slice(0, 3);

    // 🔗 Share functionality
    const handleShare = async () => {
        const shareData = {
            title: post.title,
            text: post.subtitle,
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                console.log("Shared successfully");
            } catch (err) {
                console.log("Share failed:", err);
            }
        } else {
            // fallback: copy link
            navigator.clipboard.writeText(shareData.url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <main className="bg-[#0f0e0e] min-h-screen text-white pb-24">

            {/* Back */}
            <div className="max-w-4xl mx-auto px-4 pt-8">
                <button onClick={() => navigate(-1)} className="text-zinc-400 mb-6">
                    ← Back
                </button>
            </div>

            {/* Header */}
            <div className="max-w-4xl mx-auto px-4 mb-10">
                <span className="bg-amber-500 text-black text-xs px-3 py-1 rounded-full">
                    {post.category}
                </span>

                <h1 className="text-4xl font-bold mt-4">{post.title}</h1>

                <p className="text-zinc-400 mt-3">{post.subtitle}</p>

                <div className="flex items-center gap-3 mt-4">

                    {/* Profile Image */}
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-500/30">
                        <img
                            src={post.author?.photoUrl}
                            alt="author"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Name */}
                    <p className="text-sm text-zinc-500 flex items-center gap-2">
                        {post.author?.name}
                        <button
                            onClick={handleShare}
                            className="ml-4 px-3 py-1 text-xs bg-amber-500 text-black rounded-full hover:bg-amber-400 transition-colors"
                        >
                            Share
                        </button>
                        {copied && (
                            <span className="text-green-400 ml-2 text-xs">Copied!</span>
                        )}
                    </p>

                </div>
            </div>

            {/* Image */}
            <div className="max-w-5xl mx-auto px-4 mb-10">
                <img
                    src={post.thumbnail}
                    alt=""
                    className="w-full h-80 object-cover rounded-xl"
                />
            </div>

            {/* Content */}
            <div className="max-w-5xl mx-auto px-4">
                <p className="text-zinc-300 leading-8 text-lg">
                    <div dangerouslySetInnerHTML={{ __html: post.description }} />
                </p>
            </div>

            {/* Related */}
            {related.length > 0 && (
                <div className="max-w-6xl mx-auto px-4 mt-16 mb-20">
                    <h2 className="text-xl font-bold mb-6">Related Blogs</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
                        {related.map((b) => (
                            <Link key={b._id} to={`/blog/${b._id}`}>
                                <div className="bg-[#141212] p-4 rounded-xl">
                                    <img
                                        src={b.thumbnail}
                                        className="h-40 w-full object-cover rounded"
                                    />
                                    <h3 className="mt-3 font-semibold">{b.title}</h3>
                                    <p className="text-sm text-zinc-500">{b.subtitle}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </main>
    );
}