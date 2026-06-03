import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useSelector } from "react-redux";
import { setUser } from "../redux/authslice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";








export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector(store => store.auth);

    const navLinks = [
        { label: "Home", path: "/" },
        { label: "Blogs", path: "/blogs" },
        { label: "About", path: "/abouts" },
    ];

    const isActive = (path) => location.pathname === path;


    const logoutHandler = async (e) => {

        try {
            const res = await axios.post(`http://localhost:8000/api/auth/logout`, { withCredentials: true });
            if (res.data.success) {
                navigate("/")
                dispatch(setUser(null))
            }
        } catch (error) {
            console.log(error);

        }
    }

    return (
        <nav className="sticky top-0 z-50 bg-[#0f0e0e] border-b border-[#2a2828]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                            <span className="text-black font-black text-sm">I</span>
                        </div>
                        <span className="text-white font-bold text-lg tracking-tight hidden sm:block"
                            style={{ fontFamily: "'Playfair Display', serif" }}>
                            Inkwell
                        </span>
                    </Link>

                    {/* Search Bar — center */}
                    <div className="flex-1 max-w-md hidden md:flex">
                        <div className="relative w-full">
                            <svg
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search articles…"
                                value={searchQuery}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        navigate(`/search?query=${searchQuery}`);
                                    }
                                }}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-[#1c1a1a] text-zinc-200 placeholder-zinc-500 pl-10 pr-4 py-2 rounded-full text-sm border border-[#2e2c2c] focus:outline-none focus:border-amber-500 transition-colors"
                            />
                        </div>
                    </div>

                    {/* Nav links + Login (desktop) */}
                    <div className="hidden md:flex items-center gap-5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive(link.path)
                                        ? "bg-amber-500 text-black"
                                        : "text-zinc-400 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        {/* <Link
              to="/write"
              className="ml-2 px-5 py-2 rounded-full text-sm font-semibold bg-[#1c1a1a] text-zinc-300 hover:text-white border border-[#2e2c2c] transition-colors"
            >
              ✍️ Write
            </Link> */}
                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="rounded-full">
                                        <Avatar>
                                            <AvatarImage src={user?.photoUrl} alt={user?.name} />
                                            <AvatarFallback>
                                                {user?.name?.charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent className="w-40 bg-[#1c1a1a] border border-[#2e2c2c] text-zinc-200">

                                    <DropdownMenuGroup>
                                        <DropdownMenuItem onClick={() => navigate("/dashboard/profile")}>
                                            👤 Profile
                                        </DropdownMenuItem>

                                        <DropdownMenuItem onClick={() => navigate("/dashboard/our-blogs")}>
                                            📝 Your Blogs
                                        </DropdownMenuItem>

                                        <DropdownMenuItem onClick={() => navigate("/dashboard/create-blog")}>
                                            ✍️ Write Blog
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>

                                    <DropdownMenuSeparator />

                                    <DropdownMenuGroup>
                                        <DropdownMenuItem
                                            className="text-red-500"
                                            onClick={logoutHandler}
                                        >
                                            🚪 Logout
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>

                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Link
                                to="/login"
                                className="ml-1 px-5 py-2 rounded-full text-sm font-semibold bg-white text-black hover:bg-amber-400 transition-colors"
                            >
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-zinc-400 hover:text-white p-2"
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile search */}
                <div className="md:hidden pb-3">
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search articles…"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#1c1a1a] text-zinc-200 placeholder-zinc-500 pl-10 pr-4 py-2 rounded-full text-sm border border-[#2e2c2c] focus:outline-none focus:border-amber-500 transition-colors"
                        />
                    </div>
                </div>
            </div>

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div className="md:hidden bg-[#141212] border-t border-[#2a2828] px-4 pb-4">
                    <div className="flex flex-col gap-1 pt-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setMenuOpen(false)}
                                className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(link.path)
                                        ? "bg-amber-500 text-black"
                                        : "text-zinc-400 hover:text-white hover:bg-[#1c1a1a]"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            to="/write"
                            onClick={() => setMenuOpen(false)}
                            className="mt-1 px-4 py-3 rounded-xl text-sm font-semibold bg-[#1c1a1a] text-zinc-300 border border-[#2e2c2c] text-center hover:text-white transition-colors"
                        >
                            ✍️ Write an Article
                        </Link>
                        <Link
                            to="/login"
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 px-4 py-3 rounded-xl text-sm font-semibold bg-white text-black text-center hover:bg-amber-400 transition-colors"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}