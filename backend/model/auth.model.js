import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    bio: { type: String, default: "" },
    description: { type: String, default: "" },
    location: { type: String, default: "" },
    website: { type: String, default: "" },
    twitter: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    photoUrl: {
      type: String,
      default: "https://i.pravatar.cc/150?img=12",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
}, { timestamps: true });

const Auth = mongoose.model("Auth", authSchema);
export default Auth;