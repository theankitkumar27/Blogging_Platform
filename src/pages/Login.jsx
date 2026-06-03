import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/authslice";

// ─── tiny in-memory "database" stored in localStorage ───────────────────────
// function getUsers() {
//   try {
//     return JSON.parse(localStorage.getItem("inkwell_users") || "[]");
//   } catch {
//     return [];
//   }
// }
// function saveUsers(users) {
//   localStorage.setItem("inkwell_users", JSON.stringify(users));
// }
// export function getCurrentUser() {
//   try {
//     return JSON.parse(localStorage.getItem("inkwell_current_user") || "null");
//   } catch {
//     return null;
//   }
// }
// export function logoutUser() {
//   localStorage.removeItem("inkwell_current_user");
// }

// ─── field-level validator ───────────────────────────────────────────────────
function validate(mode, fields) {
  const errs = {};
  if (mode === "signup") {
    if (!fields.name.trim()) errs.name = "Full name is required.";
    else if (fields.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";
  }
  if (!fields.email.trim()) errs.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errs.email = "Enter a valid email address.";
  if (!fields.password) errs.password = "Password is required.";
  else if (fields.password.length < 6) errs.password = "Password must be at least 6 characters.";
  if (mode === "signup") {
    if (!fields.confirm) errs.confirm = "Please confirm your password.";
    else if (fields.confirm !== fields.password) errs.confirm = "Passwords do not match.";
  }
  return errs;
}

// ─── password strength meter ─────────────────────────────────────────────────
function strength(pw) {
  if (!pw) return { score: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "Too short", color: "bg-red-500" },
    { label: "Weak", color: "bg-red-400" },
    { label: "Fair", color: "bg-amber-400" },
    { label: "Good", color: "bg-yellow-300" },
    { label: "Strong", color: "bg-green-400" },
  ];
  return { score, ...map[score] };
}

// ─── input component ──────────────────────────────────────────────────────────
function Field({ label, id, type = "text", value, onChange, error, placeholder, right }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <label htmlFor={id} className="text-zinc-400 text-xs font-medium uppercase tracking-wider">
          {label}
        </label>
        {right}
      </div>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={id}
        className={`w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-3 rounded-xl text-sm border transition-colors focus:outline-none ${
          error
            ? "border-red-500/60 focus:border-red-400"
            : "border-[#2e2c2c] focus:border-amber-500"
        }`}
      />
      {error && (
        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
          <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

// ─── main component ───────────────────────────────────────────────────────────
export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [fields, setFields] = useState({
    name: "", email: "", password: "", confirm: "",
  });

  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const pw = strength(fields.password);

  function set(key) {
    return (e) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      setErrors((er) => ({ ...er, [key]: "" }));
      setGlobalError("");
    };
  }

  function switchMode(m) {
    setMode(m);
    setFields({ name: "", email: "", password: "", confirm: "" });
    setErrors({});
    setGlobalError("");
    setSubmitted(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(mode, fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    // const users = getUsers();

    if (mode === "signup") {
    //   const exists = users.find((u) => u.email.toLowerCase() === fields.email.toLowerCase());
    //   if (exists) {
    //     setErrors({ email: "An account with this email already exists." });
    //     return;
    //   }
      const newUser = {
        // id: Date.now(),
        name: fields.name.trim(),
        email: fields.email.toLowerCase().trim(),
        password: fields.password, // in real apps: never store plaintext!
        // joined: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
        // avatar: fields.name.trim()[0].toUpperCase(),
      };
    //   setFields((prev) => [...prev, newUser]);
      console.log(newUser);
      try {
      const response = await axios.post(`http://localhost:8000/api/auth/register`, newUser, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      });
      console.log(response.data);
      if (response.data.success) {
            navigate('/')

    }} catch (error) {
      console.log(error);

    }

    //   localStorage.setItem("inkwell_current_user", JSON.stringify(newUser));
    //   setSubmitted(true);
    }

    if(mode === "login") {
        const user = {
            email: fields.email.toLowerCase().trim(),
            password: fields.password
        }
        try {
      const response = await axios.post(`http://localhost:8000/api/auth/login`, user, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true
      });
      console.log(response.data);
        if (response.data.success) {
            dispatch(setUser(response.data.user));
            navigate('/')
        }

    } catch (error) {
      console.log(error)
    }
        
    }
    //  else {
    //   const user = users.find(
    //     (u) =>
    //       u.email.toLowerCase() === fields.email.toLowerCase().trim() &&
    //       u.password === fields.password
    //   );
    //   if (!user) {
    //     setGlobalError("Incorrect email or password. Please try again.");
    //     return;
    //   }
    //   localStorage.setItem("inkwell_current_user", JSON.stringify(user));
    //   navigate("/");
    // }
  }

  // ── signup success screen ──
//   if (submitted) {
//     const user = getCurrentUser();
//     return (
//       <main className="bg-[#0f0e0e] min-h-screen text-white flex items-center justify-center px-4">
//         <div className="text-center max-w-sm w-full">
//           <div className="relative mx-auto mb-6 w-20 h-20">
//             <div className="w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-500/40 flex items-center justify-center text-3xl font-black text-amber-400">
//               {user?.avatar}
//             </div>
//             <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center border-2 border-[#0f0e0e]">
//               <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//               </svg>
//             </div>
//           </div>
//           <h2 className="text-3xl font-black mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
//             Welcome, {user?.name?.split(" ")[0]}!
//           </h2>
//           <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
//             Your Inkwell account is ready. Start exploring articles or publish your first story.
//           </p>
//           <div className="flex flex-col gap-3">
//             <button
//               onClick={() => navigate("/")}
//               className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-colors text-sm"
//             >
//               Go to Home
//             </button>
//             <button
//               onClick={() => navigate("/write")}
//               className="w-full py-3 bg-[#1c1a1a] hover:bg-[#242222] text-white border border-[#2e2c2c] font-semibold rounded-xl transition-colors text-sm"
//             >
//               ✍️ Write your first article
//             </button>
//           </div>
//         </div>
//       </main>
//     );
//   }

  return (
    <main className="bg-[#0f0e0e] min-h-screen text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <span className="text-black font-black text-xl">I</span>
            </div>
            <span className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Inkwell
            </span>
          </Link>
        </div>

        {/* Mode toggle pill */}
        <div className="flex bg-[#1a1818] rounded-2xl p-1 mb-6 border border-[#2a2828]">
          {["login", "signup"].map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                mode === m
                  ? "bg-amber-500 text-black shadow"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {m === "login" ? "Sign In" : "Create Account"}
            </button>
          ))}
        </div>

        {/* Card */}
        <div className="bg-[#131111] border border-[#242222] rounded-2xl p-7 shadow-xl">

          {/* Heading */}
          <div className="mb-6">
            <h1 className="text-2xl font-black" style={{ fontFamily: "'Playfair Display', serif" }}>
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-zinc-500 text-sm mt-1">
              {mode === "login"
                ? "Sign in to read and write on Inkwell."
                : "Join thousands of writers and readers."}
            </p>
          </div>

          {/* Global error */}
          {globalError && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-5">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {globalError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">

            {/* Name — signup only */}
            {mode === "signup" && (
              <Field
                label="Full Name"
                id="name"
                value={fields.name}
                onChange={set("name")}
                error={errors.name}
                placeholder="Jane Doe"
              />
            )}

            {/* Email */}
            <Field
              label="Email"
              id="email"
              type="email"
              value={fields.email}
              onChange={set("email")}
              error={errors.email}
              placeholder="you@example.com"
            />

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className="text-zinc-400 text-xs font-medium uppercase tracking-wider">
                  Password
                </label>
                {mode === "login" && (
                  <span className="text-amber-500 text-xs cursor-pointer hover:text-amber-400 transition-colors">
                    Forgot password?
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  value={fields.password}
                  onChange={set("password")}
                  placeholder="••••••••"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  className={`w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-3 pr-11 rounded-xl text-sm border transition-colors focus:outline-none ${
                    errors.password
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-[#2e2c2c] focus:border-amber-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                  tabIndex={-1}
                >
                  {showPw ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.password}
                </p>
              )}

              {/* Strength bar — signup only */}
              {mode === "signup" && fields.password.length > 0 && (
                <div className="mt-2.5">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((n) => (
                      <div
                        key={n}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          pw.score >= n ? pw.color : "bg-[#2e2c2c]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs ${pw.score <= 1 ? "text-red-400" : pw.score <= 2 ? "text-amber-400" : "text-green-400"}`}>
                    {pw.label}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm password — signup only */}
            {mode === "signup" && (
              <div>
                <label htmlFor="confirm" className="block text-zinc-400 text-xs font-medium uppercase tracking-wider mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    value={fields.confirm}
                    onChange={set("confirm")}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className={`w-full bg-[#1a1818] text-zinc-100 placeholder-zinc-600 px-4 py-3 pr-11 rounded-xl text-sm border transition-colors focus:outline-none ${
                      errors.confirm
                        ? "border-red-500/60 focus:border-red-400"
                        : fields.confirm && fields.confirm === fields.password
                        ? "border-green-500/50 focus:border-green-400"
                        : "border-[#2e2c2c] focus:border-amber-500"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    tabIndex={-1}
                  >
                    {showConfirm ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                  {fields.confirm && fields.confirm === fields.password && (
                    <div className="absolute right-9 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                {errors.confirm && (
                  <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.confirm}
                  </p>
                )}
              </div>
            )}

            {/* Terms — signup only */}
            {mode === "signup" && (
              <p className="text-zinc-600 text-xs leading-relaxed">
                By creating an account you agree to our{" "}
                <span className="text-amber-500 cursor-pointer hover:text-amber-400">Terms of Service</span>{" "}
                and{" "}
                <span className="text-amber-500 cursor-pointer hover:text-amber-400">Privacy Policy</span>.
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-black font-bold rounded-xl transition-colors text-sm flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {mode === "login" ? "Signing in…" : "Creating account…"}
                </>
              ) : mode === "login" ? (
                "Sign In →"
              ) : (
                "Create Account →"
              )}
            </button>
          </form>

          {/* Divider */}
          {/* <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2a2828]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#131111] px-3 text-zinc-600 text-xs">or continue with</span>
            </div>
          </div> */}

          {/* Social */}
          {/* <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2.5 bg-[#1a1818] hover:bg-[#222020] text-zinc-300 border border-[#2a2828] hover:border-zinc-600 font-medium rounded-xl transition-colors text-xs">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
                <path fill="#34A853" d="M16.04 18.013C14.956 18.712 13.567 19.09 12 19.09c-3.129 0-5.788-2.068-6.723-4.88L1.24 17.359C3.197 21.298 7.27 24 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/>
                <path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/>
                <path fill="#FBBC05" d="M5.277 14.21A7.12 7.12 0 0 1 4.909 12c0-.76.123-1.497.344-2.189L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.125Z"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 bg-[#1a1818] hover:bg-[#222020] text-zinc-300 border border-[#2a2828] hover:border-zinc-600 font-medium rounded-xl transition-colors text-xs">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </button>
          </div> */}

          {/* Mode switch hint */}
          <p className="text-center text-zinc-600 text-xs mt-5">
            {mode === "login" ? (
              <>
                Don't have an account?{" "}
                <button onClick={() => switchMode("signup")} className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                  Sign up free
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button onClick={() => switchMode("login")} className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>

        {/* Back to site */}
        <p className="text-center mt-6">
          <Link to="/" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">
            ← Back to Inkwell
          </Link>
        </p>
      </div>
    </main>
  );
}
