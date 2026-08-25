import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="flex min-h-[100px] flex-col items-center gap-5 border-t border-[#111B15]/10 px-5 py-8 text-center sm:px-[5vw] md:flex-row md:justify-between md:text-left">
      <Link
        to="/"
        className="flex items-center gap-3 font-serif text-2xl text-[#B01747]"
      >
        <div className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] border border-[#B01747]/20 font-sans text-[17px]">
          ↗
        </div>

        <span>Linkora</span>
      </Link>

      <p className="font-sans text-[13px] text-[#737B75]">
        Your world. All in one link.
      </p>

      <span className="font-sans text-[13px] text-[#737B75]">
        © {new Date().getFullYear()} Linkora
      </span>
    </footer>
  );
};

export default Footer;
