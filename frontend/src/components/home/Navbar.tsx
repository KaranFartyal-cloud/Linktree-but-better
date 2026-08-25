import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { logoutUser } from "@/features/auth/authApi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const dispatch = useAppDispatch();

  const { user, loading } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await logoutUser(dispatch);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="flex h-[72px] items-center justify-between border-b border-[#111B15]/10 px-5 sm:h-[82px] sm:px-[5vw]">
      {/* Logo */}

      <Link
        to="/"
        className="flex items-center gap-2.5 font-serif text-[25px] font-semibold text-[#B01747] sm:gap-3 sm:text-[30px]"
      >
        <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] border border-[#B01747]/20 font-sans text-[19px] sm:h-[38px] sm:w-[38px] sm:text-[22px]">
          ↗
        </div>

        <span>Linkora</span>
      </Link>

      {/* Navigation */}

      <div className="flex items-center gap-3 sm:gap-5 md:gap-9">
        <a
          href="#features"
          className="hidden font-sans text-[15px] transition-colors hover:text-[#B01747] md:block"
        >
          Features
        </a>

        <a
          href="#how-it-works"
          className="hidden font-sans text-[15px] transition-colors hover:text-[#B01747] md:block"
        >
          How it works
        </a>

        <a
          href="#why-linkora"
          className="hidden font-sans text-[15px] transition-colors hover:text-[#B01747] md:block"
        >
          Why Linkora
        </a>

        {/* Logged out */}

        {!loading && !user && (
          <>
            <Link
              to="/login"
              className="font-sans text-[13px] transition-colors hover:text-[#B01747] sm:text-[15px]"
            >
              Log in
            </Link>

            <Link
              to="/signup"
              className="rounded-[9px] bg-[#96B696] px-4 py-2.5 font-sans text-[13px] font-semibold text-[#102016] transition-all hover:-translate-y-0.5 hover:bg-[#86A886] sm:px-6 sm:py-3 sm:text-[15px]"
            >
              Sign up
            </Link>
          </>
        )}

        {/* Logged in */}

        {!loading && user && (
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className="hidden font-sans text-[13px] font-semibold text-[#17221B] transition-colors hover:text-[#B01747] sm:block sm:text-[15px]"
            >
              Dashboard
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-[9px] border border-[#B01747]/20 px-4 py-2.5 font-sans text-[13px] font-semibold text-[#B01747] transition-all hover:bg-[#B01747] hover:text-[#FFFFF6] sm:px-6 sm:py-3 sm:text-[15px]"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
