import ThemeCard from "./ThemeCard";
type theme = {
  name: string;
  background: string;
  text: string;
  card: string;
  cardText: string;
  buttons: {
    radius: number;
    shadow: string;
    opacity: number;
  };
  fonts: {
    heading: string;
    paragraph: string;
  };
};

const themes: theme[] = [
  {
    name: "Agate",
    background:
      "url(https://tiimg.tistatic.com/fp/1/009/086/240gsm-plain-polyester-curtain-fabric-641.jpg)",
    text: "#A6F300",
    card: "#A6F300",
    cardText: "#000000",
    buttons: {
      radius: 17,
      shadow: "0 4px 12px rgba(0,0,0,0.18)",
      opacity: 100,
    },
    fonts: {
      heading: "inter-card",
      paragraph: "inter-roboto",
    },
  },
  {
    name: "Air",
    background: "#ECEEF2",
    text: "#000100",
    card: "#FFFFFF",
    cardText: "#000100",
    buttons: {
      radius: 10,
      shadow: "0 4px 12px rgba(0,0,0,0.18)",
      opacity: 100,
    },
    fonts: {
      heading: "inter-roboto",
      paragraph: "inter-roboto",
    },
  },
  {
    name: "Astrid",
    background:
      "url(https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Webb%27s_First_Deep_Field.jpg/1280px-Webb%27s_First_Deep_Field.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail)",
    text: "#FFFFFF",
    card: "#FFFFFF",
    cardText: "#FFFFFF",
    buttons: {
      radius: 17,
      shadow: "0 4px 12px rgba(0,0,0,0.18)",
      opacity: 0.3,
    },
    fonts: {
      heading: "inter-roboto",
      paragraph: "inter-roboto",
    },
  },
  {
    name: "Blocks",
    background: "#802AEB",
    text: "#FFFFFF",
    card: "#E158D6",
    cardText: "#FFFFFF",
    buttons: {
      radius: 0,
      shadow: "0 4px 0 #000",
      opacity: 1,
    },
    fonts: {
      heading: "inter-roboto",
      paragraph: "inter-roboto",
    },
  },
  {
    name: "Bloom",
    background:
      "linear-gradient(135deg, #C62828 0%, #8E24AA 50%, #3949AB 100%)",
    text: "#FFFFFF",
    card: "#AEFE00",
    cardText: "#FFFFFF",
    buttons: {
      radius: 17,
      shadow: "0 4px 12px rgba(0,0,0,0.18)",
      opacity: 0.1,
    },
    fonts: {
      heading: "inter-roboto",
      paragraph: "inter-roboto",
    },
  },
];

const CustomizableThemes = () => {
  return (
    <div className="grid   grid-cols-4 md:grid-cols-5  gap-y-8 ">
      {themes.map((theme, index) => (
        <ThemeCard
          key={index}
          name={theme.name}
          background={theme.background}
          text={theme.text}
          card={theme.card}
          cardText={theme.cardText}
          btn={theme.buttons}
          fonts={theme.fonts}
        />
      ))}
    </div>
  );
};

export default CustomizableThemes;
