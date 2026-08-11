import { Palette, Type, Image, Sticker } from "lucide-react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";

type BottomEditorProps = {
  active:
    | "theme"
    | "header"
    | "wallpaper"
    | "text"
    | "buttons"
    | "colors"
    | "stickers"
    | null;
  onSelect: React.Dispatch<
    React.SetStateAction<
      | "theme"
      | "header"
      | "wallpaper"
      | "text"
      | "buttons"
      | "colors"
      | "stickers"
      | null
    >
  >;
};

const items = [
  {
    id: "theme",
    title: "Theme",
    preview: (
      <div className="h-10 w-10 rounded-xl bg-black relative overflow-hidden">
        <span className="absolute left-2 top-2 text-[10px] text-white">Aa</span>
      </div>
    ),
  },
  {
    id: "header",
    title: "Header",
    image: "/header-preview.jpg",
  },
  {
    id: "wallpaper",
    title: "Wallpaper",
    icon: Image,
  },
  {
    id: "text",
    title: "Text",
    icon: Type,
  },
  {
    id: "buttons",
    title: "Buttons",
    preview: <div className="h-10 w-10 rounded-xl bg-black" />,
  },
  {
    id: "colors",
    title: "Colors",
    preview: (
      <div className="flex h-10 w-10 overflow-hidden rounded-xl border">
        <div className="flex-1 bg-black" />
        <div className="flex-1 bg-white" />
      </div>
    ),
  },
  {
    id: "stickers",
    title: "Stickers",
    image: "/stickers.png",
  },
];

export default function BottomEditor({ active, onSelect }: BottomEditorProps) {
  return (
    <div className="fixed max-w-3xl mx-auto bottom-0 left-0 right-0 z-50  bg-white px-2 py-2 shadow-xl">
      <div className="flex items-start justify-between">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-1 items-center"
            onClick={() => onSelect(item.id as any)}
          >
            <button
              className={clsx(
                "flex flex-1 flex-col items-center gap-2",
                "transition hover:opacity-80",
              )}
            >
              <div
                className={clsx(
                  "flex h-12 w-12 items-center justify-center rounded-2xl border bg-white",
                  active === item.id && "ring-2 ring-black",
                )}
              >
                {item.preview}

                {item.image && (
                  <img
                    src={item.image}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                )}

                {item.icon && <item.icon size={24} strokeWidth={2} />}
              </div>

              <span className="text-xs font-medium">{item.title}</span>
            </button>

            {index !== items.length - 1 && (
              <div className="mx-2 h-10 w-px bg-neutral-200" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
