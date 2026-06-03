import { useState, useRef } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/authslice";
// import { setUser } from "../redux/userSlice";
// import { getCurrentUser } from "./Login";

// function saveUserProfile(updates) {
//   const users = JSON.parse(localStorage.getItem("inkwell_users") || "[]");
//   const current = getCurrentUser();
//   const updated = { ...current, ...updates };
//   const newUsers = users.map((u) => (u.id === current.id ? updated : u));
//   localStorage.setItem("inkwell_users", JSON.stringify(newUsers));
//   localStorage.setItem("inkwell_current_user", JSON.stringify(updated));
//   return updated;
// }

const socialIcons = {
    twitter: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    ),
    github: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
    ),
    linkedin: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    ),
    website: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
    ),
};

export default function ProfilePage() {
    //   const { user, setUser } = useOutletContext();
    const [editing, setEditing] = useState(false);
    const [saved, setSaved] = useState(false);
    const [preview, setPreview] = useState(null);
    const fileRef = useRef();
    const dispatch = useDispatch();
    const { user } = useSelector(store => store.auth);

    //   const [user, setUser] = useState({
    //   id: 1,
    //   name: "Prabhat Raj",
    //   email: "prabhatraj@example.com",
    //   bio: "Writer, traveler, coffee addict ☕",
    //   description: "I love writing blogs about tech, AI and startups.",
    //   location: "Delhi, India",
    //   website: "https://example.com",
    //   twitter: "https://x.com/prabhat",
    //   github: "https://github.com/prabhat",
    //   linkedin: "https://linkedin.com/in/prabhat",
    //   photoUrl: "https://i.pravatar.cc/150?img=12",
    //   joined: "April 2026"
    // });

    const [form, setForm] = useState({
        name: user.name || "",
        bio: user.bio || "",
        description: user.description || "",
        location: user.location || "",
        website: user.website || "",
        twitter: user.twitter || "",
        github: user.github || "",
        linkedin: user.linkedin || "",
        photoUrl: user.photoUrl || "",
    });

    function set(key) {
        return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
    }

    function handleImageUpload(e) {
        const file = e.target.files?.[0];
        console.log("Selected file:", file);
        if (!file) return;

        // ✅ upload ke liye (file)
        setForm((f) => ({ ...f, photoUrl: file }));

        // ✅ preview ke liye (alag state)
        const reader = new FileReader();
        reader.onload = (ev) => {
            setPreview(ev.target.result); // ✅ NOT form
        };
        reader.readAsDataURL(file);
    }

    async function handleSave() {
        // const updated = saveUserProfile(form);

        const formdata = new FormData();
        formdata.append("name", form.name);
        formdata.append("bio", form.bio);
        formdata.append("description", form.description);
        formdata.append("location", form.location);
        formdata.append("website", form.website);
        formdata.append("twitter", form.twitter);
        formdata.append("github", form.github);
        formdata.append("linkedin", form.linkedin);
        if (form?.photoUrl) {
            formdata.append("file", form.photoUrl);
        }
        console.log("Saving profile with data:", form.photoUrl);
        try {
            const response = await axios.put(`http://localhost:8000/api/auth/profile/update`, formdata, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true
            });
            if (response.data.success) {
                dispatch(setUser(response.data.user));
            }
            console.log(response.data);
        } catch (error) {
            console.log(error);

        }
        // setUser(updated);
        setEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    }

    function handleCancel() {
        setForm({
            name: user.name || "",
            bio: user.bio || "",
            description: user.description || "",
            location: user.location || "",
            website: user.website || "",
            twitter: user.twitter || "",
            github: user.github || "",
            linkedin: user.linkedin || "",
            photoUrl: user.photoUrl || "",
        });
        setEditing(false);
    }

    const inputClass =
        "w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-2.5 rounded-xl text-sm border border-[#2a2828] focus:outline-none focus:border-amber-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

    return (
        <div className="space-y-5">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        My Profile
                    </h1>
                    <p className="text-zinc-500 text-sm mt-0.5">Manage your public presence on Inkwell</p>
                </div>
                {saved && (
                    <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/25 text-green-400 px-4 py-2 rounded-xl text-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Saved!
                    </div>
                )}
            </div>

            {/* Profile card */}
            <div className="bg-[#131111] border border-[#222020] rounded-2xl overflow-hidden">

                {/* Cover banner */}
                <div className="h-28 bg-gradient-to-r from-amber-900/40 via-orange-900/30 to-zinc-900 relative">
                    <div className="absolute inset-0 opacity-20"
                        style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ea580c 0%, transparent 40%)" }} />
                </div>

                {/* Avatar + basic info */}
                <div className="px-6 pb-6">
                    <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-5">
                        <div className="relative flex-shrink-0">
                            {form.photoUrl ? (
                                <img src={preview || form.photoUrl} alt={form.name}
                                    className="w-20 h-20 rounded-full object-cover border-4 border-[#131111]" />
                            ) : (
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400/30 to-orange-500/20 border-4 border-[#131111] flex items-center justify-center text-amber-400 text-3xl font-black">
                                    {(form.name || user.name)?.[0]?.toUpperCase()}
                                </div>
                            )}
                            {editing && (
                                <>
                                    <button
                                        onClick={() => fileRef.current?.click()}
                                        className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                                    >
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </button>
                                    <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                </>
                            )}
                        </div>
                        <div className="flex-1 pt-2 sm:pt-0">
                            {editing ? (
                                <input value={form.name} onChange={set("name")} placeholder="Your full name"
                                    className={inputClass + " text-lg font-bold"} />
                            ) : (
                                <h2 className="text-xl font-bold text-white">{form.name || user.name}</h2>
                            )}
                            {!editing && form.bio && (
                                <p className="text-zinc-400 text-sm mt-1">{form.bio}</p>
                            )}
                        </div>
                    </div>

                    {/* Form fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* Bio */}
                        <div className="sm:col-span-2">
                            <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">
                                Bio <span className="text-zinc-700 normal-case">(one-liner)</span>
                            </label>
                            <input value={form.bio} onChange={set("bio")} disabled={!editing}
                                placeholder="e.g. Writer, traveler, coffee addict ☕"
                                className={inputClass} />
                        </div>

                        {/* Description */}
                        <div className="sm:col-span-2">
                            <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">
                                About / Description
                            </label>
                            <textarea value={form.description} onChange={set("description")} disabled={!editing}
                                rows={4} placeholder="Tell readers a bit about who you are and what you write about…"
                                className={inputClass + " resize-none"} />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">
                                Location
                            </label>
                            <div className="relative">
                                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600"
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <input value={form.location} onChange={set("location")} disabled={!editing}
                                    placeholder="City, Country" className={inputClass + " pl-10"} />
                            </div>
                        </div>

                        {/* Member since */}
                        <div>
                            <label className="block text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1.5">
                                Member Since
                            </label>
                            <div className="bg-[#1a1818] text-zinc-500 px-4 py-2.5 rounded-xl text-sm border border-[#2a2828]">
                                {user.joined || "Recently joined"}
                            </div>
                        </div>
                    </div>

                    {/* Social links */}
                    <div className="mt-5">
                        <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-3">
                            Social Links
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[
                                { key: "website", placeholder: "https://yourwebsite.com", label: "Website" },
                                { key: "twitter", placeholder: "https://x.com/username", label: "X / Twitter" },
                                { key: "github", placeholder: "https://github.com/username", label: "GitHub" },
                                { key: "linkedin", placeholder: "https://linkedin.com/in/username", label: "LinkedIn" },
                            ].map(({ key, placeholder, label }) => (
                                <div key={key} className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                                        {socialIcons[key]}
                                    </div>
                                    <input value={form[key]} onChange={set(key)} disabled={!editing}
                                        placeholder={placeholder}
                                        className={inputClass + " pl-10"} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Preview badges (read mode) */}
                    {!editing && (form.website || form.twitter || form.github || form.linkedin) && (
                        <div className="flex flex-wrap gap-2 mt-4">
                            {[
                                { key: "website", label: "Website", href: form.website },
                                { key: "twitter", label: "Twitter", href: form.twitter },
                                { key: "github", label: "GitHub", href: form.github },
                                { key: "linkedin", label: "LinkedIn", href: form.linkedin },
                            ].filter((s) => s.href).map((s) => (
                                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-3 py-1.5 bg-[#1a1818] border border-[#2a2828] text-zinc-400 hover:text-amber-400 hover:border-amber-500/30 rounded-full text-xs transition-colors">
                                    {socialIcons[s.key]}
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-end gap-3 pb-4">
                {editing ? (
                    <>
                        <button onClick={handleCancel}
                            className="px-5 py-2.5 bg-[#1a1818] hover:bg-[#222020] text-zinc-300 border border-[#2a2828] text-sm font-semibold rounded-xl transition-colors">
                            Cancel
                        </button>
                        <button onClick={handleSave}
                            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-xl transition-colors flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Save Changes
                        </button>
                    </>
                ) : (
                    <button onClick={() => setEditing(true)}
                        className="px-6 py-2.5 bg-[#1a1818] hover:bg-[#222020] text-zinc-200 border border-[#2a2828] hover:border-amber-500/30 text-sm font-semibold rounded-xl transition-colors flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit Profile
                    </button>
                )}
            </div>
        </div>
    );
}
