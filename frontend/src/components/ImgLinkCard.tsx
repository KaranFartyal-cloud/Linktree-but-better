interface ImgLinkCardProps {
  background: string;
  color: string;
  borderRadius: number;
  boxShadow: string;
}

const ImgLinkCard = ({
  background,
  color,
  borderRadius,
  boxShadow,
}: ImgLinkCardProps) => {
  return (
    <div
      className="
      cursor-pointer
        group
        relative
        overflow-hidden
        p-4
        transition-all
        duration-300
        ease-out
        hover:-translate-y-1
        hover:scale-[1.01]
        active:scale-[0.995]
      "
      style={{
        background,
        color,
        borderRadius,
        boxShadow,
      }}
    >
      {/* Hover glow */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
        style={{
          boxShadow: "0 16px 40px rgba(0,0,0,0.18)",
          borderRadius,
        }}
      />

      <img
        src="/images/thorfinn2.jpg"
        alt="Image"
        draggable={false}
        className="
          relative
          z-10
          h-80
          w-full
          rounded-xl
          object-cover
          select-none
          transition-transform
          duration-500
          group-hover:scale-105
        "
      />

      <p
        className="
          relative
          z-10
          mt-3
          text-center
          font-medium
        "
      >
        Instagram
      </p>
    </div>
  );
};

export default ImgLinkCard;
