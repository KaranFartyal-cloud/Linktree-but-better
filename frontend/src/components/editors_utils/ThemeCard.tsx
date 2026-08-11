import { Zap } from "lucide-react";
import React from "react";
import clsx from "clsx";
import { useDesign } from "@/hooks/useDesign";

type ThemeCardProps = {
  name: string;
  background: string;
  text: string;
  card: string;
  cardText: string;
  btn: {
    radius: number;
    shadow: string;
    opacity: number;
  };
  fonts: {
    heading: string;
    paragraph: string;
  };
};

const isImage = (value: string) => {
  return (
    value.startsWith("/") ||
    value.startsWith("http") ||
    value.startsWith("data:image")
  );
};

const ThemeCard = ({
  name,
  background,
  text,
  card,
  cardText,
  btn,
  fonts,
}: ThemeCardProps) => {
  const image = isImage(background);
  const { updateDesign } = useDesign();

  const applyTheme = () => {
    updateDesign({
      colors: {
        background,
        text,
        card,
        cardText,
      },
      buttons: { radius: btn.radius, shadow: btn.shadow, opacity: btn.opacity },
      fonts: {
        heading: fonts.heading,
        paragraph: fonts.paragraph,
      },
    });
  };

  return (
    <div className="group  cursor-pointer " onClick={applyTheme}>
      <div
        className="
      relative
      aspect-3/4
      w-30
      overflow-hidden
      rounded-[24px]
      border
      border-neutral-200
      shadow-sm
      transition-all
      duration-200
      hover:scale-[0.97]
      hover:shadow-md

    "
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={
            image
              ? {
                  backgroundImage: `url(${background})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : {
                  background,
                }
          }
        />

        {/* Overlay (optional) */}
        <div className="absolute inset-0  bg-black/5" />

        {/* Typography Preview */}
        <span
          className={clsx(
            "absolute left-5 top-3 text-[30px] font-medium drop-shadow capitalize",
            fonts.heading,
          )}
          style={{ color: cardText }}
        >
          Aa
        </span>

        {/* Button Preview */}
        <div
          className="absolute bottom-5 -right-5 h-12 w-30 "
          style={{
            background: card,
            borderRadius: btn.radius,
            opacity: btn.opacity,
            boxShadow: btn.shadow ? btn.shadow : "none",
          }}
        />
      </div>

      <p className="mt-3 text-center text-lg font-medium text-neutral-600 ">
        {name}
      </p>
    </div>
  );
};

export default ThemeCard;
