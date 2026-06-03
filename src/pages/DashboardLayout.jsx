import { NavLink, Outlet, useNavigate } from "react-router-dom";
// import { getCurrentUser, logoutUser } from "./Login";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authslice.js";

const tabs = [
  {
    key: "profile",
    label: "Profile",
    path: "/dashboard/profile",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    desc: "Edit your personal info",
  },
  {
    key: "create-blog",
    label: "Create Blog",
    path: "/dashboard/create-blog",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M12 4v16m8-8H4" />
      </svg>
    ),
    desc: "Write a new article",
  },
  {
    key: "our-blogs",
    label: "Our Blogs",
    path: "/dashboard/our-blogs",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v8a2 2 0 01-2 2zM9 14h6M9 10h4" />
      </svg>
    ),
    desc: "Manage your articles",
  },
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(store => store.auth);
//   const [user, setUser] = useState(getCurrentUser());
  const [mobileTabOpen, setMobileTabOpen] = useState(false);

//   useEffect(() => {
//     const u = getCurrentUser();
//     if (!u) navigate("/login");
//     else setUser(u);
//   }, [navigate]);

// const user = {
//   name: "Prabhat Raj",
//   email: "prabhatraj@example.com",
//   photoUrl: "https://i.pravatar.cc/150?img=12", // dummy profile image
//   avatar: "P" // fallback agar image na ho
// };

  function handleLogout() {
    logoutUser();
    navigate("/login");
  }
  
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

  if (!user) return null;

  return (
    <div className="bg-[#0c0b0b] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6 items-start">

          {/* ─── Left Sidebar (1/4) ─── */}
          <aside className="hidden lg:flex w-64 flex-shrink-0 flex-col gap-3 sticky top-24 self-start">

            {/* User card */}
            <div className="bg-[#131111] border border-[#222020] rounded-2xl p-5 flex flex-col items-center text-center">
              {/* Avatar circle */}
              <div className="relative mb-3">
                {user.photoUrl ? (
                  <img src={user.photoUrl} alt={user.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-amber-500/40" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400/30 to-orange-500/20 border-2 border-amber-500/40 flex items-center justify-center text-amber-400 text-2xl font-black">
                    {user.avatar || user.name?.[0]?.toUpperCase()}
                  </div>
                )}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-[#131111]" />
              </div>
              <p className="text-zinc-100 font-bold text-sm leading-tight">{user.name}</p>
              <p className="text-zinc-500 text-xs mt-0.5 truncate w-full">{user.email}</p>
              <span className="mt-2 inline-block px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs rounded-full">
                Writer
              </span>
            </div>

            {/* Nav tabs */}
            <nav className="bg-[#131111] border border-[#222020] rounded-2xl overflow-hidden">
              {tabs.map((tab, i) => (
                <NavLink
                  key={tab.key}
                  to={tab.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3.5 transition-all group relative ${
                      i !== tabs.length - 1 ? "border-b border-[#1a1818]" : ""
                    } ${
                      isActive
                        ? "bg-amber-500/10 text-amber-400"
                        : "text-zinc-400 hover:text-zinc-100 hover:bg-[#1a1818]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-amber-500 rounded-r-full" />
                      )}
                      <span className={isActive ? "text-amber-400" : "text-zinc-500 group-hover:text-zinc-300"}>
                        {tab.icon}
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-tight">{tab.label}</p>
                        <p className={`text-xs mt-0.5 ${isActive ? "text-amber-400/60" : "text-zinc-600"}`}>
                          {tab.desc}
                        </p>
                      </div>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Sign out */}
            <button
              onClick={logoutHandler}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[#131111] border border-[#222020] text-red-400 hover:text-red-300 hover:bg-red-500/5 hover:border-red-500/20 rounded-2xl text-sm font-medium transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </aside>

          {/* ─── Mobile top tab bar ─── */}
          <div className="lg:hidden w-full mb-4">
            <div className="bg-[#131111] border border-[#222020] rounded-2xl p-3">
              {/* User row */}
              {/* <div className="flex items-center gap-3 mb-3 pb-3 border-b border-[#1a1818]">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400/30 to-orange-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-sm">
                  {user.avatar || user.name?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-zinc-100 font-semibold text-sm truncate">{user.name}</p>
                  <p className="text-zinc-600 text-xs truncate">{user.email}</p>
                </div>
                <button onClick={handleLogout} className="text-red-400 text-xs border border-red-500/20 px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-colors">
                  Sign out
                </button>
              </div> */}
              {/* Tab pills */}
              <div className="flex gap-2">
                {tabs.map((tab) => (
                  <NavLink
                    key={tab.key}
                    to={tab.path}
                    className={({ isActive }) =>
                      `flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive ? "bg-amber-500 text-black" : "text-zinc-400 hover:text-white hover:bg-[#1e1c1c]"
                      }`
                    }
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Right Content Area (3/4) ─── */}
          <main className="flex-1 min-w-0">
            {/* <Outlet context={{ user, setUser }} /> */}
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
