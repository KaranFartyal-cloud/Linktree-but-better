import type { DesignSettings } from "@/types/design";
import { Menu } from "lucide-react";
import React from "react";

interface LinkCardProps {
  background: string;
  color: string;
  borderRadius: number;
  boxShadow: string;
}

const LinkCard = ({
  background,
  color,
  borderRadius,
  boxShadow,
}: LinkCardProps) => {
  return (
    <div
      className=" group relative overflow-hidden flex items-center px-5 py-3 mb-4 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] active:scale-[0.99] "
      style={{ background, color, borderRadius, boxShadow }}
    >
      {" "}
      {/* Hover shadow */}{" "}
      <div
        className=" pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 "
        style={{ boxShadow: "0 12px 28px rgba(0,0,0,0.18)", borderRadius }}
      />{" "}
      {/* Gloss sweep */}{" "}
      <div className=" pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full " />
      <img
        draggable={false}
        src="/images/thorfinn2.jpg"
        alt="icon"
        className="relative z-10 h-12 w-12 rounded-full object-cover"
      />
      <p className="relative z-10 flex-1 text-center font-medium">Instagram</p>
      <Menu className="relative z-10" />
    </div>
  );
};

export default LinkCard;
