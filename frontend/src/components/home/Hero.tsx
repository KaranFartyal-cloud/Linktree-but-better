import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="px-5 pt-16 sm:px-[5vw] sm:pt-21.25">
      <div className="mx-auto max-w-300 text-center">
        {/* Heading */}

        <div className="relative inline-block">
          <h1 className="font-serif  font-normal leading-[0.94] tracking-[-2.5px] text-[#B01747] sm:text-[clamp(30px,7.2vw,80px)] sm:leading-[0.92] sm:tracking-[-5px]">
            Your world.
            <br />
            All in one link.
          </h1>

          {/* Badge */}

          <div className="mt-7 flex h-[58px] w-[135px] rotate-[-7deg] items-center justify-center rounded-[50%] border-2 border-[#B01747] sm:absolute sm:-bottom-2 sm:-right-[145px] sm:mt-0 sm:h-[70px] sm:w-[160px]">
            <span className="rotate-[7deg] font-[cursive] text-[20px] text-[#B01747] sm:text-[25px]">
              with Linkora
            </span>
          </div>
        </div>

        {/* Description */}

        <p className="mx-auto mt-8 max-w-[660px] font-sans text-[16px] font-medium leading-[1.65] text-[#26332A] sm:mt-12 sm:text-[18px]">
          Create your own beautiful page, share everything you are, and bring
          all your important links together in one simple place.
        </p>

        {/* Buttons */}

        <div className="mt-7 flex flex-col gap-3 px-2 sm:mt-8 sm:flex-row sm:justify-center sm:gap-4 sm:px-0">
          <Link
            to="/signup"
            className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#96B696] bg-[#96B696] px-7 py-4 font-sans text-[15px] font-semibold text-[#102016] transition-all hover:-translate-y-1 hover:bg-[#86A886] hover:shadow-lg sm:w-auto sm:min-w-[155px]"
          >
            Get started
          </Link>

          <a
            href="#how-it-works"
            className="inline-flex w-full items-center justify-center rounded-[10px] border border-[#96B696] bg-transparent px-7 py-4 font-sans text-[15px] font-semibold text-[#6D806E] transition-all hover:-translate-y-1 hover:bg-[#96B696] hover:text-[#102016] sm:w-auto sm:min-w-[155px]"
          >
            Learn more
          </a>
        </div>
      </div>

      {/* Image placeholder */}

      <div className="mx-auto mt-12 h-[280px] w-full rounded-[18px] bg-white/40 p-2.5 shadow-[0_20px_60px_rgba(30,45,35,0.05)] sm:mt-16 sm:h-[520px] sm:w-[min(1200px,90vw)] sm:rounded-[24px] sm:p-[10px]">
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-[13px] border-2 border-dashed border-[#111B15]/15 text-[#111B15]/30 sm:rounded-[18px]">
          <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[13px] border border-[#111B15]/15 text-[22px] sm:h-[58px] sm:w-[58px] sm:text-[25px]">
            ✦
          </div>

          <p className="px-5 text-center font-sans text-xs sm:text-sm">
            Your Linkora page preview
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
