import { MoreVertical } from "lucide-react";
import React from "react";
interface LinkCardProps {
  title: string;
  url: string;
  image: string;
  clicks?: number;
}

const LinkSection = ({ title, url, image, clicks = 0 }: LinkCardProps) => {
  return (
    <div className="flex items-center cursor-pointer justify-between rounded-[28px] border border-neutral-200 h-20 bg-white p-3 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-5">
        <img
          src={image}
          alt={title}
          className="h-10 rounded-xl object-cover ring-1 ring-neutral-200"
        />

        <div className="flex flex-col gap-1">
          <h3 className=" font-medium leading-none">{title}</h3>

          <p className=" text-sm text-neutral-500">
            {/* {clicks} clicks   to do */}
            {/* <span className="mx-2 text-sm">·</span> */}
            {url}
          </p>
        </div>
      </div>

      <button className="rounded-full p-2 transition hover:bg-neutral-100">
        <MoreVertical className="text-neutral-500" />
      </button>
    </div>
  );
};

export default LinkSection;
