import { Share } from "lucide-react";
import React from "react";

const Banner = ({ imgUrl }: { imgUrl: string | undefined }) => {
  return (
    <section className="relative h-56 overflow-hidden">
      <img
        draggable={false}
        src={imgUrl || ""}
        alt="Banner"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Top buttons */}
      <button className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md">
        ✱
      </button>

      <button className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md">
        <Share />
      </button>
    </section>
  );
};

export default Banner;
