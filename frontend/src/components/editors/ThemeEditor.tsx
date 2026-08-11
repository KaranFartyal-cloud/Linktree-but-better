import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CustomizableThemes from "../editors_utils/CustomizableThemes";
import CuratedThemes from "../editors_utils/CuratedThemes";

const ThemeEditor = () => {
  return (
    <section className="flex h-[60vh] flex-col">
      {/* Fixed Header */}
      <div className="shrink-0 border-b bg-white">
        <div className="p-3">
          <h1 className="text-2xl font-display font-medium">Theme</h1>
        </div>

        <Tabs defaultValue="customizable" className="w-full">
          <TabsList className="w-full" variant="line">
            <TabsTrigger value="customizable">Customizable</TabsTrigger>

            <TabsTrigger value="curated">Curated</TabsTrigger>
          </TabsList>

          {/* Scrollable */}
          <div className="h-[calc(80vh-110px)] overflow-y-auto p-4">
            <TabsContent value="customizable" className="mt-0">
              <CustomizableThemes />
            </TabsContent>

            <TabsContent value="curated" className="mt-0">
              <CuratedThemes />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default ThemeEditor;
