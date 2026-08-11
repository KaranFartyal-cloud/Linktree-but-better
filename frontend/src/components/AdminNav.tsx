import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const AdminNav = () => {
  return (
    <nav className="flex items-center justify-between p-4  text-white">
      <Avatar className="size-13">
        <AvatarImage src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </nav>
  );
};

export default AdminNav;
