import { useState, useEffect } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";
import { useSelector , useDispatch} from "react-redux";
import axios from "axios";
import { setBlog } from "../redux/blogslice.js";




// function getUserBlogs() {
//   return JSON.parse(localStorage.getItem("inkwell_user_blogs") || "[]");
// }
// function saveUserBlogs(blogs) {
//   localStorage.setItem("inkwell_user_blogs", JSON.stringify(blogs));
// }

// const dummyBlogs = [
//   {
//     id: "1",
//     title: "AI is the Future",
//     excerpt: "Artificial Intelligence is transforming the world rapidly...",
//     content: "Full content of AI blog...",
//     category: "Technology",
//     tags: ["AI", "Future"],
//     coverUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
//     date: "Apr 20, 2026",
//     readTime: "5 min read",
//     wordCount: 1200,
//   },
//   {
//     id: "2",
//     title: "Design Thinking",
//     excerpt: "Design is not just how it looks...",
//     content: "Full content of design blog...",
//     category: "Design",
//     tags: ["UX", "UI"],
//     coverUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
//     date: "Apr 18, 2026",
//     readTime: "4 min read",
//     wordCount: 900,
//   },
//   {
//     id: "3",
//     title: "Travel the World",
//     excerpt: "Travel opens your mind...",
//     content: "Full travel content...",
//     category: "Travel",
//     tags: ["Travel", "Life"],
//     coverUrl: "",
//     date: "Apr 15, 2026",
//     readTime: "6 min read",
//     wordCount: 1500,
//   },
// ];

const categoryColors = {
  Technology: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Design: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Culture: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  Science: "bg-green-500/10 text-green-400 border-green-500/20",
  Travel: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Philosophy: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export default function OurBlogsPage() {
//   const { user } = useOutletContext();
  const navigate = useNavigate();
  const dispatch = useDispatch();
//   const [blogs, setBlogs] = useState(getUserBlogs());
// const [blogs, setBlogs] = useState(dummyBlogs);
//   const [deleteId, setDeleteId] = useState(null);
//   const [editBlog, setEditBlog] = useState(null);
//   const [editForm, setEditForm] = useState({});
  const [search, setSearch] = useState("");
//   const [savingEdit, setSavingEdit] = useState(false);

  const { blog } = useSelector(store => store.blog)
  console.log(blog, "blog from redux");
  
  

//   useEffect(() => {
//     setBlogs(getUserBlogs());
//   }, []);


    const getOwnBlog = async () => {
        try {
            const res = await axios.post(`http://localhost:8000/api/blogs/own`, {}, { withCredentials: true })
            if (res.data.success) {
                dispatch(setBlog(res.data.blogs))
            }
        } catch (error) {
            console.log(error);

        }
    }

       const deleteBlog = async (id) => {
        try {
            const res = await axios.delete(`http://localhost:8000/api/blogs/delete/${id}`, { withCredentials: true })
            if (res.data.success) {
                const updatedBlogData = blog.filter((blogItem) => blogItem?._id !== id);
                dispatch(setBlog(updatedBlogData))
            }
            console.log(res.data.message);

        } catch (error) {
            console.log(error);
        }

    }

  const filtered = (blog || []).filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      (b.category || "").toLowerCase().includes(search.toLowerCase())
  );

   useEffect(() => {
        getOwnBlog()
    }, [])


//   function handleDelete(id) {
//     const updated = blogs.filter((b) => b.id !== id);
//     // saveUserBlogs(updated);
//     setBlogs(updated);
//     setDeleteId(null);
//   }

//   function openEdit(blog) {
//     setEditBlog(blog);
//     setEditForm({
//       title: blog.title,
//       excerpt: blog.excerpt,
//       content: blog.content,
//       category: blog.category,
//       tags: (blog.tags || []).join(", "),
//       coverUrl: blog.coverUrl || "",
//     });
//   }

//   async function handleSaveEdit() {
//     setSavingEdit(true);
//     await new Promise((r) => setTimeout(r, 500));
//     const updated = blogs.map((b) =>
//       b.id === editBlog.id
//         ? {
//             ...b,
//             title: editForm.title,
//             excerpt: editForm.excerpt || editForm.content.slice(0, 140) + "…",
//             content: editForm.content,
//             category: editForm.category,
//             tags: editForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
//             coverUrl: editForm.coverUrl,
//           }
//         : b
//     );
//     // saveUserBlogs(updated);
//     setBlogs(updated);
//     setBlogs(updated);
//     setEditBlog(null);
//     setSavingEdit(false);
//   }

  const inputClass =
    "w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-2.5 rounded-xl text-sm border border-[#2a2828] focus:outline-none focus:border-amber-500 transition-colors";

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Blogs
          </h1>
          {/* <p className="text-zinc-500 text-sm mt-0.5">
            {blog.length} article{blog.length !== 1 ? "s" : ""} published
          </p> */}
        </div>
        <div className="flex gap-3 items-center">
          {/* Search */}
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              className="bg-[#1a1818] text-zinc-300 placeholder-zinc-600 pl-9 pr-4 py-2 text-sm rounded-xl border border-[#2a2828] focus:outline-none focus:border-amber-500 transition-colors w-40" />
          </div>
          <button onClick={() => navigate("/dashboard/create-blog")}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-xl transition-colors flex-shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Post
          </button>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="bg-[#131111] border border-[#222020] rounded-2xl py-20 text-center">
          <div className="w-14 h-14 rounded-full bg-[#1a1818] flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v8a2 2 0 01-2 2zM9 14h6M9 10h4" />
            </svg>
          </div>
          <p className="text-zinc-400 font-semibold mb-1">
            {search ? "No articles match your search" : "No articles yet"}
          </p>
          <p className="text-zinc-600 text-sm mb-5">
            {search ? "Try a different keyword." : "Write your first blog post and it will appear here."}
          </p>
          {!search && (
            <button onClick={() => navigate("/dashboard/create-blog")}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-xl transition-colors">
              Write First Article
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div key={item._id}
              className="bg-[#131111] border border-[#222020] rounded-2xl overflow-hidden hover:border-zinc-700 transition-all group flex flex-col">

              {/* Cover */}
              {item.thumbnail ? (
                <div className="h-40 overflow-hidden">
                  <img src={item.thumbnail} alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              ) : (
                <div className="h-20 bg-gradient-to-r from-amber-900/20 via-orange-900/10 to-zinc-900/50 flex items-center justify-center">
                  <svg className="w-8 h-8 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v8a2 2 0 01-2 2z" />
                  </svg>
                </div>
              )}

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                  {item.category && (
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${categoryColors[item.category] || "bg-zinc-800 text-zinc-400 border-zinc-700"}`}>
                      {item.category}
                    </span>
                  )}
                  {/* <span className="text-zinc-600 text-xs ml-auto">{item.date}</span> */}
                </div>

                <h3 className="text-zinc-100 font-bold text-base leading-snug mb-2 line-clamp-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.title}
                </h3>

                <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 flex-1 mb-3">
                  {item.subtitle}
                </p>

                {/* Tags */}
                {/* {item.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs text-zinc-600 bg-[#1a1818] px-2 py-0.5 rounded-full border border-[#2a2828]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )} */}

                {/* Footer: stats + actions */}
                <div className="flex items-center justify-between pt-3 border-t border-[#1a1818]">
                  {/* <div className="flex items-center gap-3 text-xs text-zinc-600">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      {item.readTime}
                    </span>
                    <span>{item.wordCount} words</span>
                  </div> */}
                  <div className="flex items-center gap-2">
                    {/* Edit */}
                    <button onClick={() => navigate(`/dashboard/create-blog/${item._id}`)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1e1c1c] hover:bg-[#262424] text-zinc-400 hover:text-amber-400 border border-[#2a2828] hover:border-amber-500/30 text-xs font-medium rounded-lg transition-colors">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </button>
                    {/* Delete */}
                    <button onClick={() => deleteBlog(item._id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1e1c1c] hover:bg-red-500/10 text-zinc-400 hover:text-red-400 border border-[#2a2828] hover:border-red-500/30 text-xs font-medium rounded-lg transition-colors">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ─── Delete Confirm Modal ─── */}
      {/* {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}>
          <div className="bg-[#161414] border border-[#2a2828] rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white text-center mb-2">Delete Article?</h3>
            <p className="text-zinc-400 text-sm text-center mb-6">
              This action cannot be undone. The article will be permanently removed from your collection.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 bg-[#1a1818] border border-[#2a2828] text-zinc-300 text-sm font-semibold rounded-xl hover:bg-[#222020] transition-colors">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteId)}
                className="flex-1 py-2.5 bg-red-500 hover:bg-red-400 text-white text-sm font-bold rounded-xl transition-colors">
                Delete
              </button>
            </div>
          </div>
        </div>
      )} */}

      {/* ─── Edit Modal ─── */}
      {/* {editBlog && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto"
          style={{ backgroundColor: "rgba(0,0,0,0.80)", backdropFilter: "blur(4px)" }}>
          <div className="bg-[#161414] border border-[#2a2828] rounded-2xl w-full max-w-2xl my-8 shadow-2xl"> */}

            {/* Modal header */}
            {/* <div className="flex items-center justify-between px-6 py-4 border-b border-[#1e1c1c]">
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                Edit Article
              </h3>
              <button onClick={() => setEditBlog(null)}
                className="w-8 h-8 rounded-full bg-[#1e1c1c] text-zinc-400 hover:text-white flex items-center justify-center transition-colors text-lg">
                ✕
              </button>
            </div> */}

            {/* Modal body */}
            {/* <div className="p-6 space-y-4">

              <div>
                <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">Title</label>
                <input value={editForm.title}
                  onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                  className={inputClass} />
              </div>

              <div>
                <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">Excerpt</label>
                <textarea value={editForm.excerpt} rows={2}
                  onChange={(e) => setEditForm((f) => ({ ...f, excerpt: e.target.value }))}
                  className={inputClass + " resize-none"} />
              </div>

              <div>
                <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">Content</label>
                <textarea value={editForm.content} rows={10}
                  onChange={(e) => setEditForm((f) => ({ ...f, content: e.target.value }))}
                  className={inputClass + " resize-none font-mono"} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">Category</label>
                  <select value={editForm.category}
                    onChange={(e) => setEditForm((f) => ({ ...f, category: e.target.value }))}
                    className={inputClass + " cursor-pointer"}>
                    <option value="">Select…</option>
                    {["Technology","Design","Culture","Science","Travel","Philosophy"].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">Tags</label>
                  <input value={editForm.tags}
                    onChange={(e) => setEditForm((f) => ({ ...f, tags: e.target.value }))}
                    placeholder="ux, design" className={inputClass} />
                </div>
              </div>

              <div>
                <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">Cover Image URL</label>
                <input value={editForm.coverUrl}
                  onChange={(e) => setEditForm((f) => ({ ...f, coverUrl: e.target.value }))}
                  placeholder="https://…" className={inputClass} />
              </div>
            </div> */}

            {/* Modal footer */}
            {/* <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setEditBlog(null)}
                className="flex-1 py-2.5 bg-[#1a1818] border border-[#2a2828] text-zinc-300 text-sm font-semibold rounded-xl hover:bg-[#222020] transition-colors">
                Cancel
              </button>
              <button onClick={handleSaveEdit} disabled={savingEdit}
                className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-black text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                {savingEdit ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Save Changes
                  </>
                )}
              </button>
    //         </div> */}
    {/* //       </div> */}
    {/* //     </div> */}
    {/* //   )} */}
    </div>
  );
}