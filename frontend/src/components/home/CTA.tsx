import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section
      id="why-linkora"
      className="px-5 py-[100px] text-center sm:px-[5vw] sm:py-[150px]"
    >
      <div className="mx-auto max-w-[900px]">
        <p className="mb-4 font-sans text-[12px] font-bold uppercase tracking-[2px] text-[#B01747] sm:mb-5 sm:text-[13px]">
          Your identity. Your links.
        </p>

        <h2 className="font-serif text-[48px] font-normal leading-[0.98] tracking-[-2px] sm:text-[clamp(48px,5vw,75px)]">
          Everything you are,
          <br />
          <span className="text-[#B01747]">in one place.</span>
        </h2>

        <Link
          to="/signup"
          className="mt-9 inline-flex w-full items-center justify-center rounded-[10px] bg-[#96B696] px-8 py-4 font-sans text-[15px] font-semibold text-[#102016] transition-all hover:-translate-y-1 hover:bg-[#86A886] hover:shadow-lg sm:mt-10 sm:w-auto"
        >
          Start with Linkora
        </Link>
      </div>
    </section>
  );
};

export default CTA;
