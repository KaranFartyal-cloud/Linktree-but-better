import { ArrowLeft, Menu, Share } from "lucide-react";

import Banner from "./Banner";
import ProfileSection from "./ProfileSection";
import { useNavigate } from "react-router-dom";
import { useDesign } from "@/hooks/useDesign";
import LinkCard from "./LinkCard";
import ImgLinkCard from "./ImgLinkCard";

const DesignPreview = () => {
  const navigate = useNavigate();
  const { design } = useDesign();

  console.log(design);
  return (
    <>
      {/* nav */}
      <header className="flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-3">
          <ArrowLeft
            className="size-7 cursor-pointer "
            onClick={() => navigate("/admin/links")}
          />
          <h1 className="font-display text-3xl font-semibold">Design</h1>
        </div>

        <div className="flex gap-3">
          <button className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
            <Share />
          </button>
        </div>
      </header>

      {/* hero section  */}
      <section
        className="    
          h-screen
          overflow-y-auto
          rounded-[32px]
          bg-transparent
        
        "
        style={{
          background: design.colors.background,
          color: design.colors.text,
        }}
      >
        <Banner imgUrl={design.header.bannerUrl} />

        <ProfileSection
          fontFam={design.fonts.heading}
          imgUrl={design.header.avatarUrl}
        />

        {/* links wrapper */}

        <section
          className="
          px-4
          "
        >
          {/* link card */}
          <LinkCard
            background={design.colors.card}
            color={design.colors.cardText}
            borderRadius={design.buttons.radius}
            boxShadow={design.buttons.shadow}
          
          />
          {/* image link card */}
          <ImgLinkCard
            background={design.colors.card}
            color={design.colors.cardText}
            borderRadius={design.buttons.radius}
            boxShadow={design.buttons.shadow}
          
          />

          <div className="h-100"></div>
        </section>
      </section>
    </>
  );
};

export default DesignPreview;
