import express from "express";
import { loginUser, logoutUser, registerUser, updateProfile } from "../controller/auth.user.js";
import { singleUpload } from "../middleware/multer.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";


const authrouter = express.Router();

authrouter.post("/register", registerUser);
authrouter.post("/login", loginUser);
authrouter.post("/logout", logoutUser);
authrouter.route("/profile/update").put(isAuthenticated, singleUpload, updateProfile)

export default authrouter;
