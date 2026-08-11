import clsx from "clsx";
import React from "react";

const ProfileSection = ({
  imgUrl,
  fontFam,
}: {
  imgUrl: string | undefined;
  fontFam: string | undefined;
}) => {
  return (
    <section className="relative flex flex-col items-center  pb-10">
      <img
        src={imgUrl || ""}
        alt="profile"
        draggable={false}
        className="
      -mt-14
      h-28
      w-28
      rounded-full
      border-4
      border-[#ECEEF1]
      object-cover
      shadow-lg
    "
      />

      <h1
        className={clsx(
          "mt-2",
          "text-3xl",
          "font-semibold capitalize ",
          fontFam,
        )}
      >
        KaranFartyal
      </h1>

      <img src="/icon/insta.svg" className="mt-2 h-9 " />
    </section>
  );
};

export default ProfileSection;
