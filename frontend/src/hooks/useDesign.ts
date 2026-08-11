import { useContext } from "react";
import { DesignContext } from "@/context/DesignContext";
export const useDesign = () => {
  const context = useContext(DesignContext);
  if (!context) {
    throw new Error("useDesign must be used within DesignProvider");
  }
  return context;
};

hello this is evve hi code