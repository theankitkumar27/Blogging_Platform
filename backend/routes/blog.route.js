import express from "express";
import { singleUpload1 } from "../middleware/multer.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import { createBlog, deleteBlog, getAllBlogs, getOwnBlogs, updateBlog } from "../controller/blog.js";


const blogrouter = express.Router();

blogrouter.post("/", isAuthenticated, createBlog);
blogrouter.put("/:blogId", isAuthenticated, singleUpload1, updateBlog);
blogrouter.post("/own", isAuthenticated, getOwnBlogs);
blogrouter.get("/allBlogs", getAllBlogs);
blogrouter.delete("/delete/:id", isAuthenticated, deleteBlog);


export default blogrouter;
