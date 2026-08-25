import { Link } from "react-router-dom";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Add your links",
      description:
        "Add every website and social profile you want your audience to find.",
    },
    {
      number: "02",
      title: "Design your page",
      description:
        "Pick your colors, fonts, backgrounds, banners and button styles.",
    },
    {
      number: "03",
      title: "Share your link",
      description:
        "Share your Linkora URL anywhere and let people discover everything you do.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="grid grid-cols-1 gap-14 bg-[#F3F4E8] px-5 py-[90px] sm:px-[8vw] sm:py-[120px] lg:grid-cols-2 lg:gap-[100px]"
    >
      {/* Left */}

      <div>
        <p className="mb-4 font-sans text-[12px] font-bold uppercase tracking-[2px] text-[#B01747] sm:mb-5 sm:text-[13px]">
          Simple by design
        </p>

        <h2 className="font-serif text-[48px] font-normal leading-[0.98] tracking-[-2px] sm:text-[clamp(48px,5vw,75px)]">
          Build your page
          <br />
          <span className="text-[#B01747]">in minutes.</span>
        </h2>

        <p className="my-7 max-w-[500px] font-sans text-[16px] leading-[1.7] text-[#58635B] sm:my-8 sm:text-[17px]">
          Add your links, customize your design, and share your Linkora profile
          with the world. No complicated setup.
        </p>

        <Link
          to="/signup"
          className="inline-flex w-full items-center justify-center rounded-[10px] bg-[#96B696] px-7 py-4 font-sans text-[15px] font-semibold text-[#102016] transition-all hover:-translate-y-1 hover:bg-[#86A886] sm:w-auto"
        >
          Create your page
        </Link>
      </div>

      {/* Steps */}

      <div>
        {steps.map((step) => (
          <div
            key={step.number}
            className="grid grid-cols-[42px_1fr] gap-4 border-b border-[#111B15]/10 py-7 sm:grid-cols-[60px_1fr] sm:gap-5 sm:py-8"
          >
            <span className="font-sans text-[13px] font-bold text-[#B01747]">
              {step.number}
            </span>

            <div>
              <h3 className="font-serif text-[25px] font-normal sm:text-[27px]">
                {step.title}
              </h3>

              <p className="mt-2 max-w-[400px] font-sans text-[14px] leading-[1.6] text-[#667067] sm:text-[15px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
