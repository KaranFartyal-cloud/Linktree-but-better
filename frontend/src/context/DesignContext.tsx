import React, { createContext, useMemo, useState } from "react";
import { defaultDesign, type DesignSettings } from "@/types/design";
type DesignContextType = {
  design: DesignSettings;
  updateDesign: (patch: Partial<DesignSettings>) => void;
  updateColors: (patch: Partial<DesignSettings["colors"]>) => void;
  updateHeader: (patch: Partial<DesignSettings["header"]>) => void;
  updateButtons: (patch: Partial<DesignSettings["buttons"]>) => void;
  resetDesign: () => void;
};
export const DesignContext = createContext<DesignContextType | undefined>(
  undefined,
);
export const DesignProvider = ({ children }: { children: React.ReactNode }) => {
  const [design, setDesign] = useState<DesignSettings>(defaultDesign);
  const updateDesign = (patch: Partial<DesignSettings>) => {
    setDesign((prev) => ({ ...prev, ...patch }));
  };
  const updateColors = (patch: Partial<DesignSettings["colors"]>) => {
    setDesign((prev) => ({ ...prev, colors: { ...prev.colors, ...patch } }));
  };
  const updateHeader = (patch: Partial<DesignSettings["header"]>) => {
    setDesign((prev) => ({ ...prev, header: { ...prev.header, ...patch } }));
  };
  const updateButtons = (patch: Partial<DesignSettings["buttons"]>) => {
    setDesign((prev) => ({ ...prev, buttons: { ...prev.buttons, ...patch } }));
  };
  const resetDesign = () => {
    setDesign(defaultDesign);
  };
  const value = useMemo(
    () => ({
      design,
      updateDesign,
      updateColors,
      updateHeader,
      updateButtons,
      resetDesign,
    }),
    [design],
  );
  return (
    <DesignContext.Provider value={value}> {children} </DesignContext.Provider>
  );
};
