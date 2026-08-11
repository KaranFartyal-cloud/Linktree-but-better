export interface DesignSettings {
  colors: { background: string; text: string; card: string; cardText: string };
  header: { bannerUrl?: string; avatarUrl?: string };
  buttons: { radius: number; shadow: string; opacity: number };
  fonts: {
    heading: string;
    paragraph: string;
  };
}

export const defaultDesign: DesignSettings = {
  colors: {
    background: "#ECEEF1",
    text: "#000000",
    card: "#FFFFFF",
    cardText: "#000000",
  },
  header: {
    bannerUrl: "/images/thorfinn2.jpg",
    avatarUrl: "/images/thorfinn.jpg",
  },
  buttons: { radius: 20, shadow: "", opacity: 1 },
  fonts: {
    heading: "inter-roboto",
    paragraph: "inter-roboto",
  },
};
