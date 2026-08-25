const Features = () => {
  const features = [
    {
      number: "01",
      title: "All your links",
      description:
        "Bring your Instagram, YouTube, GitHub, portfolio, website and everything else together in one place.",
    },
    {
      number: "02",
      title: "Make it yours",
      description:
        "Choose your colors, fonts, backgrounds, buttons and banners to create a page that actually feels like you.",
    },
    {
      number: "03",
      title: "Share everywhere",
      description:
        "One simple link that you can put in your Instagram bio, YouTube description, resume or anywhere else.",
    },
  ];

  return (
    <section
      id="features"
      className="mx-auto max-w-[1200px] px-5 py-[90px] sm:px-[5vw] sm:py-[150px]"
    >
      <div>
        <p className="mb-4 font-sans text-[12px] font-bold uppercase tracking-[2px] text-[#B01747] sm:mb-5 sm:text-[13px]">
          Everything you need
        </p>

        <h2 className="font-serif text-[48px] font-normal leading-[0.98] tracking-[-2px] sm:text-[clamp(48px,5vw,75px)]">
          One page.
          <br />
          <span className="text-[#B01747]">Endless possibilities.</span>
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-[70px] sm:gap-5 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.number}
            className="min-h-[240px] rounded-[18px] border border-[#111B15]/10 bg-[#FFFFF6]/65 p-6 transition-all hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(30,45,35,0.07)] sm:min-h-[280px] sm:p-8"
          >
            <span className="font-sans text-[13px] font-bold text-[#96B696]">
              {feature.number}
            </span>

            <h3 className="mt-10 font-serif text-[28px] font-normal sm:mt-[55px] sm:text-[30px]">
              {feature.title}
            </h3>

            <p className="mt-4 font-sans text-[15px] leading-[1.7] text-[#58635B]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
