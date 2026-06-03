import React, { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import JoditEditor from "jodit-react";
import { setBlog } from "../redux/blogslice.js";

const EditBlog = () => {
  const editor = useRef(null);
  const [loading, setLoading] = useState(false);
  const [publish, setPublish] = useState(false);

  const { blogId: id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { blog } = useSelector((store) => store.blog);
  const selectBlog = blog.find((b) => b._id === id);
  console.log(selectBlog);

  const [content, setContent] = useState(selectBlog?.description || "");

  const [blogData, setBlogData] = useState({
    title: selectBlog?.title || "",
    subtitle: selectBlog?.subtitle || "",
    description: content,
    category: selectBlog?.category || "",
  });
  
  const [previewThumbnail, setPreviewThumbnail] = useState(selectBlog?.thumbnail);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBlogData((prev) => ({ ...prev, [name]: value }));
  };

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setBlogData({ ...blogData, thumbnail: file });
      const reader = new FileReader();
      reader.onloadend = () => setPreviewThumbnail(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const updateBlogHandler = async () => {
    const formData = new FormData();
    formData.append("title", blogData.title);
    formData.append("subtitle", blogData.subtitle);
    formData.append("description", content);
    formData.append("category", blogData.category);
    formData.append("thumbnail", blogData.thumbnail);

    try {
      setLoading(true);
      const res = await axios.put(
        `http://localhost:8000/api/blogs/${id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const togglePublishUnpublish = async (action) => {
    try {
      const res = await axios.patch(
        `https://mern-blog-ha28.onrender.com/api/v1/blog/${id}`,
        { action },
        { withCredentials: true }
      );

      if (res.data.success) {
        setPublish(!publish);
        navigate("/dashboard/your-blog");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBlog = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:8000/api/blogs/delete/${id}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        const updated = blog.filter((b) => b?._id !== id);
        dispatch(setBlog(updated));
        navigate("/dashboard/your-blog");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const inputClass =
    "w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-2.5 rounded-xl text-sm border border-[#2a2828] focus:outline-none focus:border-amber-500 transition-colors";

  return (
    <div className="min-h-screen bg-[#0f0d0d] text-white px-4 md:px-8 py-10">
      <div className="max-w-4xl mx-auto bg-[#131111] border border-[#222020] rounded-2xl p-6 md:p-8 space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-black">Edit Blog</h1>
          <p className="text-zinc-500 text-sm mt-1">Update your blog details</p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => togglePublishUnpublish(selectBlog?.isPublished ? "false" : "true")}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-xl"
          >
            {selectBlog?.isPublished ? "Unpublish" : "Publish"}
          </button>

          <button
            onClick={deleteBlog}
            className="px-4 py-2 bg-red-500 hover:bg-red-400 text-white text-sm font-bold rounded-xl"
          >
            Delete
          </button>
        </div>

        {/* Title */}
        <div>
          <label className="text-zinc-400 text-sm">Title</label>
          <input
            name="title"
            value={blogData.title}
            onChange={handleChange}
            className={inputClass + " mt-2"}
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="text-zinc-400 text-sm">Subtitle</label>
          <input
            name="subtitle"
            value={blogData.subtitle}
            onChange={handleChange}
            className={inputClass + " mt-2"}
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-zinc-400 text-sm">Description</label>
          <div className="mt-2 border border-[#2a2828] rounded-xl p-2 bg-[#1a1818]">
            <JoditEditor
              ref={editor}
              value={content}
              onChange={(newContent) => setContent(newContent)}
              className="jodit_toolbar"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="text-zinc-400 text-sm">Category</label>
          <select
            value={blogData.category}
            onChange={(e) => setBlogData({ ...blogData, category: e.target.value })}
            className={inputClass + " mt-2"}
          >
            <option value="">Select</option>
            <option value="Web Development">Web Development</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Blogging">Blogging</option>
            <option value="Photography">Photography</option>
            <option value="Cooking">Cooking</option>
            <option value="Technology">Technology</option>
            

          </select>
        </div>

        {/* Thumbnail */}
        <div>
          <label className="text-zinc-400 text-sm">Thumbnail</label>
          <input type="file" onChange={selectThumbnail} className={inputClass + " mt-2"} />

          {previewThumbnail && (
            <img src={previewThumbnail} className="w-64 mt-3 rounded-xl border border-[#2a2828]" />
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-[#1a1818] border border-[#2a2828] text-zinc-300 rounded-xl"
          >
            Back
          </button>

          <button
            onClick={updateBlogHandler}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl"
          >
            {loading ? "Please wait..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditBlog;
