import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAppDispatch } from "../app/hooks";
import { loginUser } from "../features/auth/authApi";

const API_URL = import.meta.env.VITE_API_URL;

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await loginUser(dispatch, email, password);

      navigate("/admin");
    } catch (error: any) {
      setError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/api/auth/google`;
  };

  return (
    <main className="min-h-screen bg-[#FFFFF6]">
      {/* ================= NAVBAR ================= */}

      <nav className="flex h-[80px] items-center justify-between border-b border-[#17221B]/10 px-6 md:px-12">
        <Link
          to="/"
          className="flex items-center gap-3 font-serif text-2xl font-semibold text-[#B01747]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#B01747]/20 font-sans text-xl">
            ↗
          </div>
          Linkora
        </Link>

        <div className="flex items-center gap-3 font-sans text-sm text-[#58635B]">
          <span className="hidden sm:inline">Don't have an account?</span>

          <Link
            to="/signup"
            className="rounded-[9px] bg-[#96B696] px-5 py-2.5 font-semibold text-[#102016] transition hover:bg-[#86A886]"
          >
            Sign up
          </Link>
        </div>
      </nav>

      {/* ================= LOGIN AREA ================= */}

      <section className="grid min-h-[calc(100vh-80px)] lg:grid-cols-2">
        {/* ================= LEFT BRANDING ================= */}

        <div className="relative hidden overflow-hidden bg-[#B01747] px-12 py-16 lg:flex xl:px-20">
          {/* Decorative circles */}

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#FFFFF6]/20" />

          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full border border-[#FFFFF6]/10" />

          <div className="relative z-10 flex max-w-xl flex-col justify-between">
            <div>
              <p className="mb-8 font-sans text-sm font-semibold uppercase tracking-[3px] text-[#96B696]">
                Welcome back
              </p>

              <h1 className="font-serif text-[clamp(55px,5vw,82px)] font-normal leading-[0.95] tracking-[-3px] text-[#FFFFF6]">
                Your world.
                <br />
                <span className="text-[#96B696]">All in one link.</span>
              </h1>

              <p className="mt-8 max-w-md font-sans text-lg leading-[1.7] text-[#FFFFF6]/75">
                Everything you share, create and build — all connected through
                one beautiful Linkora page.
              </p>
            </div>

            {/* Bottom quote */}

            <div className="mt-20">
              <div className="mb-5 h-px w-16 bg-[#96B696]" />

              <p className="max-w-md font-serif text-2xl leading-relaxed text-[#FFFFF6]/90">
                "One link can tell your whole story."
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT LOGIN ================= */}

        <div className="flex items-center justify-center px-6 py-16 md:px-12">
          <div className="w-full max-w-[430px]">
            {/* Heading */}

            <div className="mb-10">
              <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[2px] text-[#B01747]">
                Login
              </p>

              <h2 className="font-serif text-5xl font-normal tracking-[-2px] text-[#17221B]">
                Welcome back.
              </h2>

              <p className="mt-4 font-sans text-[15px] leading-6 text-[#737B75]">
                Log in to manage your links and customize your Linkora page.
              </p>
            </div>

            {/* Error */}

            {error && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
                {error}
              </div>
            )}

            {/* ================= GOOGLE ================= */}

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-[10px] border border-[#17221B]/15 bg-white px-5 py-3.5 font-sans text-sm font-semibold text-[#17221B] transition hover:border-[#17221B]/30 hover:bg-[#FAFAF4]"
            >
              {/* Google icon */}
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21.35 12.23c0-.79-.07-1.55-.2-2.27H12v4.3h5.23a4.47 4.47 0 0 1-1.94 2.93v2.43h3.14c1.84-1.7 2.92-4.2 2.92-7.39Z"
                  fill="#4285F4"
                />

                <path
                  d="M12 21.5c2.63 0 4.84-.87 6.45-2.36l-3.14-2.43c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.5A9.75 9.75 0 0 0 12 21.5Z"
                  fill="#34A853"
                />

                <path
                  d="M6.54 13.6a5.86 5.86 0 0 1 0-3.74v-2.5H3.3a9.76 9.76 0 0 0 0 8.74l3.24-2.5Z"
                  fill="#FBBC05"
                />

                <path
                  d="M12 5.83c1.43 0 2.72.49 3.73 1.45l2.8-2.8C16.84 2.9 14.63 2 12 2a9.75 9.75 0 0 0-8.7 5.36l3.24 2.5C7.31 7.55 9.46 5.83 12 5.83Z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>

            {/* Divider */}

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#17221B]/10" />

              <span className="font-sans text-xs uppercase tracking-wider text-[#9AA29C]">
                or
              </span>

              <div className="h-px flex-1 bg-[#17221B]/10" />
            </div>

            {/* ================= FORM ================= */}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-sans text-sm font-semibold text-[#17221B]"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full rounded-[10px] border border-[#17221B]/15 bg-white px-4 py-3.5 font-sans text-sm text-[#17221B] outline-none transition placeholder:text-[#A0A7A2] focus:border-[#B01747] focus:ring-2 focus:ring-[#B01747]/10"
                />
              </div>

              {/* Password */}

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="font-sans text-sm font-semibold text-[#17221B]"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="font-sans text-xs font-medium text-[#B01747] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full rounded-[10px] border border-[#17221B]/15 bg-white px-4 py-3.5 font-sans text-sm text-[#17221B] outline-none transition placeholder:text-[#A0A7A2] focus:border-[#B01747] focus:ring-2 focus:ring-[#B01747]/10"
                />
              </div>

              {/* Login button */}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-[10px] bg-[#96B696] px-5 py-3.5 font-sans text-sm font-bold text-[#102016] transition-all hover:-translate-y-0.5 hover:bg-[#86A886] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {loading ? "Logging in..." : "Log in"}
              </button>
            </form>

            {/* Signup */}

            <p className="mt-8 text-center font-sans text-sm text-[#737B75]">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-[#B01747] hover:underline"
              >
                Create one
              </Link>
            </p>

            {/* Terms */}

            <p className="mt-8 text-center font-sans text-xs leading-5 text-[#9AA29C]">
              By continuing, you agree to Linkora's Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
