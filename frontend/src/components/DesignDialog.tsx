import React from "react";
import { Eye, Paintbrush, Plus, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const actions = [
  {
    icon: Plus,
    label: "Add",
    link: null,
  },
  {
    icon: Eye,

    label: "Design",
    link: "/admin/design",
  },
  {
    icon: Sparkles,
    label: "Enhance",
    link: null,
  },
];

const DesignDialog = () => {
  const navigate = useNavigate();

  return (
    <section className="fixed px-10 bottom-6 right-0 ">
      <div className="flex items-center  rounded-[30px] border border-neutral-200 bg-white py-2 px-1   shadow-xl">
        {actions.map(({ icon: Icon, label, link }) => (
          <Button
            key={label}
            variant="outline"
            className="flex items-center gap-2 rounded-[30px] border-none px-3 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            onClick={() => link && navigate(link)}
          >
            <Icon size={20} />
            <span className="text-sm font-medium">{label}</span>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default DesignDialog;
