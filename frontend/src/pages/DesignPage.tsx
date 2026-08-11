import BottomEditor from "@/components/BottomEditor";
import DesignPreview from "@/components/DesignPreview";
import HeaderEditor from "@/components/editors/HeaderEditor";
import ThemeEditor from "@/components/editors/ThemeEditor";
import { Drawer, DrawerContent } from "@/components/ui/drawer";

import React, { useEffect, useState } from "react";

const DesignPage = () => {
  const [activeEditor, setActiveEditor] = useState<
    | "theme"
    | "header"
    | "wallpaper"
    | "text"
    | "buttons"
    | "colors"
    | "stickers"
    | null
  >(null);

  useEffect(() => {
    //resets the theme when the component unmounts
    return () => {
      setActiveEditor(null);
    };
  }, []);

  useEffect(() => {
    console.log(activeEditor);
  }, [activeEditor]);

  return (
    <div className="max-w-2xl mx-auto">
      {/* testing data */}

      <DesignPreview />

      <BottomEditor active={activeEditor} onSelect={setActiveEditor} />
      {/* theme Editor */}
      <Drawer
        open={activeEditor === "theme"}
        onOpenChange={(open) => {
          if (!open) setActiveEditor(null);
        }}
      >
        <DrawerContent >
          <ThemeEditor />
        </DrawerContent>
      </Drawer>

      {/* header editor */}
      <Drawer
        open={activeEditor === "header"}
        onOpenChange={(open) => {
          if (!open) setActiveEditor(null);
        }}
      >
        <DrawerContent>
          <HeaderEditor />
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default DesignPage;
