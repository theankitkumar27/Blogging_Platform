// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useOutletContext } from "react-router-dom";

// const categoryOptions = [
//   "Technology", "Design", "Culture", "Science", "Travel", "Philosophy",
// ];

// function getUserBlogs() {
//   return JSON.parse(localStorage.getItem("inkwell_user_blogs") || "[]");
// }
// function saveUserBlogs(blogs) {
//   localStorage.setItem("inkwell_user_blogs", JSON.stringify(blogs));
// }

// function passwordStrength(pw) {
//   return pw; // not used here, just placeholder
// }

// export default function CreateBlogPage() {
//   const navigate = useNavigate();
//   const { user } = useOutletContext();

//   const [title, setTitle] = useState("");
//   const [excerpt, setExcerpt] = useState("");
//   const [content, setContent] = useState("");
//   const [category, setCategory] = useState("");
//   const [tags, setTags] = useState("");
//   const [coverUrl, setCoverUrl] = useState("");
//   const [activeTab, setActiveTab] = useState("write");
//   const [published, setPublished] = useState(false);
//   const [errors, setErrors] = useState({});

//   const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
//   const readTime = Math.max(1, Math.round(wordCount / 200));

//   function validate() {
//     const e = {};
//     if (!title.trim()) e.title = "Title is required.";
//     if (!content.trim()) e.content = "Content cannot be empty.";
//     if (!category) e.category = "Please select a category.";
//     return e;
//   }

//   function handlePublish() {
//     const e = validate();
//     if (Object.keys(e).length) { setErrors(e); return; }
//     const blogs = getUserBlogs();
//     const newBlog = {
//       id: Date.now(),
//       title: title.trim(),
//       excerpt: excerpt.trim() || content.slice(0, 140) + "…",
//       content,
//       category,
//       tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
//       coverUrl,
//       author: user.name,
//       authorId: user.id,
//       date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
//       readTime: `${readTime} min read`,
//       wordCount,
//     };
//     saveUserBlogs([newBlog, ...blogs]);
//     setPublished(true);
//   }

//   function reset() {
//     setTitle(""); setExcerpt(""); setContent(""); setCategory("");
//     setTags(""); setCoverUrl(""); setPublished(false); setErrors({});
//     setActiveTab("write");
//   }

//   const inputClass =
//     "w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-2.5 rounded-xl text-sm border border-[#2a2828] focus:outline-none focus:border-amber-500 transition-colors";

//   if (published) {
//     return (
//       <div className="flex flex-col items-center justify-center py-20 text-center">
//         <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/25 flex items-center justify-center mb-5">
//           <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//           </svg>
//         </div>
//         <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
//           Article Published!
//         </h2>
//         <p className="text-zinc-400 text-sm mb-7 max-w-sm">
//           "<span className="text-zinc-200">{title}</span>" has been added to your blog collection.
//         </p>
//         <div className="flex gap-3 flex-wrap justify-center">
//           <button onClick={reset}
//             className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl text-sm transition-colors">
//             Write Another
//           </button>
//           <button onClick={() => navigate("/dashboard/our-blogs")}
//             className="px-6 py-2.5 bg-[#1a1818] border border-[#2a2828] text-zinc-300 font-semibold rounded-xl text-sm hover:text-white transition-colors">
//             View Our Blogs →
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">

//       {/* Header + toolbar */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
//             Create Blog
//           </h1>
//           <p className="text-zinc-500 text-sm mt-0.5">{wordCount} words · {readTime} min read</p>
//         </div>
//         <div className="flex items-center gap-3">
//           {/* Write / Preview toggle */}
//           <div className="flex bg-[#1a1818] rounded-xl p-1 border border-[#2a2828]">
//             {["write", "preview"].map((t) => (
//               <button key={t} onClick={() => setActiveTab(t)}
//                 className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
//                   activeTab === t ? "bg-amber-500 text-black" : "text-zinc-400 hover:text-white"
//                 }`}>
//                 {t}
//               </button>
//             ))}
//           </div>
//           <button onClick={handlePublish}
//             className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-xl transition-colors flex items-center gap-2">
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
//             </svg>
//             Publish
//           </button>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

//         {/* Main editor */}
//         <div className="xl:col-span-2 bg-[#131111] border border-[#222020] rounded-2xl p-5 space-y-4">
//           {activeTab === "write" ? (
//             <>
//               {/* Title */}
//               <div>
//                 <textarea value={title} onChange={(e) => { setTitle(e.target.value); setErrors((er) => ({ ...er, title: "" })); }}
//                   placeholder="Article title…" rows={2}
//                   className="w-full bg-transparent text-white text-2xl font-black resize-none border-none outline-none placeholder-zinc-700 leading-snug"
//                   style={{ fontFamily: "'Playfair Display', serif" }} />
//                 {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
//               </div>

//               <div className="border-t border-[#1e1c1c]" />

//               {/* Excerpt */}
//               <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)}
//                 placeholder="Short summary (optional — auto-generated if left blank)…" rows={2}
//                 className="w-full bg-transparent text-zinc-400 text-sm resize-none border-none outline-none placeholder-zinc-700 leading-relaxed" />

//               <div className="border-t border-[#1e1c1c]" />

//               {/* Format hints */}
//               <div className="flex gap-2 flex-wrap">
//                 {[["**bold**", "B"], ["_italic_", "I"], ["## Heading", "H"], ["> Quote", '"'], ["---", "—"]].map(([ins, label]) => (
//                   <button key={label}
//                     onClick={() => setContent((c) => c + (c ? "\n\n" : "") + ins)}
//                     className="px-3 py-1 bg-[#1e1c1c] border border-[#2a2828] text-zinc-500 text-xs rounded-lg hover:text-zinc-200 hover:border-zinc-500 transition-colors font-mono">
//                     {label}
//                   </button>
//                 ))}
//               </div>

//               {/* Content */}
//               <div>
//                 <textarea value={content} onChange={(e) => { setContent(e.target.value); setErrors((er) => ({ ...er, content: "" })); }}
//                   placeholder={"Start writing your article…\n\nUse **bold**, ## headings, > quotes…"} rows={18}
//                   className="w-full bg-transparent text-zinc-300 text-sm resize-none border-none outline-none placeholder-zinc-700 leading-[1.9] font-mono" />
//                 {errors.content && <p className="text-red-400 text-xs">{errors.content}</p>}
//               </div>
//             </>
//           ) : (
//             // PREVIEW
//             <div>
//               {title ? (
//                 <h1 className="text-3xl font-black text-white mb-4 leading-tight"
//                   style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h1>
//               ) : (
//                 <p className="text-zinc-600 italic mb-4">No title yet…</p>
//               )}
//               {excerpt && <p className="text-zinc-400 text-lg mb-6 pb-6 border-b border-[#1e1c1c]">{excerpt}</p>}
//               {content ? (
//                 content.split("\n\n").map((block, i) => {
//                   if (block.startsWith("## "))
//                     return <h2 key={i} className="text-xl font-bold text-zinc-100 mt-6 mb-3">{block.replace("## ", "")}</h2>;
//                   if (block.startsWith("> "))
//                     return <blockquote key={i} className="border-l-4 border-amber-500 pl-4 my-4 text-zinc-400 italic">{block.replace("> ", "")}</blockquote>;
//                   if (block === "---") return <hr key={i} className="border-[#1e1c1c] my-5" />;
//                   return <p key={i} className="text-zinc-400 leading-relaxed mb-4 text-sm">{block.replace(/\*\*([^*]+)\*\*/g, (_, t) => t)}</p>;
//                 })
//               ) : (
//                 <p className="text-zinc-600 italic">Nothing written yet…</p>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Sidebar settings */}
//         <div className="space-y-4">

//           {/* Cover image */}
//           <div className="bg-[#131111] border border-[#222020] rounded-2xl p-4">
//             <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-3">Cover Image</p>
//             {coverUrl ? (
//               <div className="relative rounded-xl overflow-hidden mb-2">
//                 <img src={coverUrl} alt="cover" className="w-full h-32 object-cover" />
//                 <button onClick={() => setCoverUrl("")}
//                   className="absolute top-2 right-2 w-6 h-6 bg-black/70 text-white rounded-full flex items-center justify-center text-xs hover:bg-black transition-colors">
//                   ✕
//                 </button>
//               </div>
//             ) : (
//               <div className="h-28 bg-[#1a1818] rounded-xl border border-dashed border-[#2a2828] flex flex-col items-center justify-center mb-2 text-zinc-600 text-xs gap-1">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
//                     d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                 </svg>
//                 No cover image
//               </div>
//             )}
//             <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)}
//               placeholder="Paste image URL…" className={inputClass} />
//           </div>

//           {/* Settings */}
//           <div className="bg-[#131111] border border-[#222020] rounded-2xl p-4 space-y-4">
//             <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Settings</p>

//             {/* Category */}
//             <div>
//               <label className="block text-zinc-500 text-xs mb-1.5">Category</label>
//               <select value={category}
//                 onChange={(e) => { setCategory(e.target.value); setErrors((er) => ({ ...er, category: "" })); }}
//                 className={inputClass + " cursor-pointer"}>
//                 <option value="">Select category…</option>
//                 {categoryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
//               </select>
//               {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category}</p>}
//             </div>

//             {/* Tags */}
//             <div>
//               <label className="block text-zinc-500 text-xs mb-1.5">Tags <span className="text-zinc-700">(comma separated)</span></label>
//               <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="ux, design, ethics"
//                 className={inputClass} />
//               {tags && (
//                 <div className="flex flex-wrap gap-1.5 mt-2">
//                   {tags.split(",").map((t) => t.trim()).filter(Boolean).map((tag) => (
//                     <span key={tag} className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs rounded-full">
//                       #{tag}
//                     </span>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Stats */}
//           <div className="bg-[#131111] border border-[#222020] rounded-2xl p-4">
//             <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-3">Stats</p>
//             <div className="grid grid-cols-2 gap-2">
//               {[
//                 { label: "Words", value: wordCount },
//                 { label: "Read time", value: `${readTime} min` },
//                 { label: "Chars", value: content.length },
//                 { label: "Paragraphs", value: content.split("\n\n").filter(Boolean).length },
//               ].map((s) => (
//                 <div key={s.label} className="bg-[#1a1818] rounded-xl p-3 text-center">
//                   <p className="text-lg font-black text-amber-400">{s.value}</p>
//                   <p className="text-zinc-600 text-xs mt-0.5">{s.label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
} from "@/components/ui/select";
import axios from "axios";
import { setBlog } from "../redux/blogslice.js";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


export default function CreateBlogPage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const { blog: blogs } = useSelector(store => store.blog);
    const navigate = useNavigate();



    const dispatch = useDispatch();

    function setCategorys(value) {
        setDescription(value);
    }
    
     const createBlogHandler = async () => {
        console.log(title, description)
            console.log(blogs[0]);
            try {
                const res = await axios.post(`http://localhost:8000/api/blogs`, { title, description }, {
                headers: {
                    "Content-Type": "application/json",
                },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setBlog([...(blogs || []), res.data.blog]));
                navigate(`/dashboard/create-blog/${res.data.blog._id}`);
            }else{
                console.log("Blog creation failed")
            }
        } catch (error) {
            console.log(error)
        } 

    }

    const inputClass =
        "w-full bg-[#1a1818] text-zinc-100 px-4 py-3 rounded-xl text-sm border border-[#2a2828] focus:outline-none focus:border-amber-500 transition-colors";

    return (
        <div className="w-full">

            {/* Page container (NO margin, NO padding hack) */}
            <div className="bg-[#131111] border border-[#222020] rounded-2xl p-6 md:p-10">

                {/* Header */}
                <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Create Blog
                </h1>

                <p className="text-zinc-500 text-sm mt-2">
                    Write your story and publish it to the world
                </p>

                {/* Form */}
                <div className="mt-10 space-y-6">

                    {/* Title */}
                    <div>
                        <label className="text-zinc-500 text-xs uppercase tracking-wider">
                            Enter Title
                        </label>

                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Your blog title..."
                            className={`${inputClass} mt-2`}
                        />
                    </div>

                    {/* Category Dropdown */}
                    <div>
                        <label className="text-zinc-500 text-xs uppercase tracking-wider">
                            Select Category
                        </label>

                        <div className="mt-2">

                            <Select onValueChange={setCategorys}>

                                <SelectTrigger className="w-full bg-[#1a1818] text-zinc-100 border border-[#2a2828] rounded-xl px-4 py-3 focus:border-amber-500">
                                    <SelectValue placeholder="Choose category" />
                                </SelectTrigger>

                                <SelectContent className="bg-[#131111] border border-[#222020] text-zinc-100">

                                    <SelectGroup>
                                        <SelectLabel className="text-zinc-500">
                                            Categories
                                        </SelectLabel>

                                        <SelectItem value="Web">Web</SelectItem>
                                        <SelectItem value="Travel">Travel</SelectItem>
                                        <SelectItem value="Vlogs">Vlogs</SelectItem>

                                    </SelectGroup>

                                </SelectContent>

                            </Select>

                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4">

                        <button className="px-5 py-2.5 bg-[#1a1818] hover:bg-[#222020] text-zinc-300 border border-[#2a2828] text-sm font-semibold rounded-xl transition-colors">
                            Cancel
                        </button>

                        <button onClick={createBlogHandler} className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-xl transition-colors">
                            Continue
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}