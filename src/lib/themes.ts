export const fonts = {
  editorial: { label: "Editorial serif", stack: '"Fraunces Variable", Georgia, serif' },
  clean: { label: "Modern sans", stack: '"Manrope Variable", Arial, sans-serif' },
  classic: { label: "Classic serif", stack: 'Georgia, serif' },
} as const;

export type Font = keyof typeof fonts;
export type Brand = { background: string; ink: string; accent: string; font: Font };

export const themes = {
  dwell: {
    name: "Dwell",
    style: "Modern luxury",
    description: "Cinematic photography and elegant type for design-led real estate.",
    brand: { background: "#F5EFE6", ink: "#211C18", accent: "#7A4B35", font: "editorial" },
    hero: {
      headline: "At home in the desert.",
      summary: "Thoughtful real estate for Scottsdale and the surrounding Sonoran desert.",
      image: "/demo-assets/dwell.webp",
      alt: "Contemporary desert home with warmly lit windows at sunset",
    },
    nameSample: "Morgan Hayes",
    marketSample: "Scottsdale, Arizona",
  },
  juniper: {
    name: "Juniper",
    style: "Warm editorial",
    description: "An airy split layout for a neighborhood-focused practice.",
    brand: { background: "#F3F1E7", ink: "#22362F", accent: "#435D4E", font: "classic" },
    hero: {
      headline: "Make yourself at home.",
      summary: "A steady hand for finding your place on the Cape.",
      image: "/demo-assets/juniper.webp",
      alt: "A coastal shingle house with an olive door and hydrangeas",
    },
    nameSample: "Claire Bennett",
    marketSample: "Cape Cod, Massachusetts",
  },
  form: {
    name: "Form",
    style: "Urban contemporary",
    description: "Bold typography and a magazine layout for a city specialist.",
    brand: { background: "#F1EEF7", ink: "#24203A", accent: "#5339A1", font: "clean" },
    hero: {
      headline: "Find your part of the city.",
      summary: "A closer look at buying and selling in Brooklyn.",
      image: "/demo-assets/form.webp",
      alt: "Historic brick brownstones with iron stoops",
    },
    nameSample: "Jordan Reed",
    marketSample: "Brooklyn, New York",
  },
  grove: {
    name: "Grove",
    style: "Southern California suburban",
    description: "A garden-toned layout for neighborhood specialists in Pasadena and the San Gabriel Valley.",
    brand: { background: "#F7F4EA", ink: "#24362A", accent: "#345B43", font: "clean" },
    hero: {
      headline: "Find your place in Pasadena.",
      summary: "Local help buying and selling in Pasadena and the San Gabriel Valley.",
      image: "/demo-assets/grove.webp",
      alt: "Spanish Revival bungalow with a red tile roof and a garden path",
    },
    nameSample: "Elena Moreno",
    marketSample: "Pasadena, California",
  },
  tide: {
    name: "Tide",
    style: "Southern California coastal",
    description: "An open, photo-led design with ocean blues for beach-town real estate.",
    brand: { background: "#F0F7F8", ink: "#183744", accent: "#245F70", font: "editorial" },
    hero: {
      headline: "A little closer to the coast.",
      summary: "Buy or sell with a local guide in Encinitas and along the North County coast.",
      image: "/demo-assets/tide.webp",
      alt: "A beach cottage terrace overlooking the Pacific Ocean",
    },
    nameSample: "Avery Chen",
    marketSample: "Encinitas, California",
  },
} as const satisfies Record<string, {
  name: string;
  style: string;
  description: string;
  brand: Brand;
  hero: { headline: string; summary: string; image: string; alt: string };
  nameSample: string;
  marketSample: string;
}>;

export type Theme = keyof typeof themes;

export function contrastRatio(first: string, second: string) {
  const luminance = (color: string) => {
    const rgb = [1, 3, 5].map((offset) => {
      const channel = Number.parseInt(color.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };

  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

export function buttonText(accent: string) {
  return contrastRatio(accent, "#FFFFFF") >= 4.5 ? "#FFFFFF" : "#000000";
}
