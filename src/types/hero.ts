export type HeroBackgroundType =
  | "image"
  | "video";
  export interface HeroCTA {
  label: string;
  href: string;
}
export interface Hero {
  title: string;

  subtitle: string;

  backgroundType: HeroBackgroundType;

  backgroundSrc: string;

  primaryCTA: HeroCTA;

  secondaryCTA?: HeroCTA;
}