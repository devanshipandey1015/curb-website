export type FoodId =
  | "chilli"
  | "noodles"
  | "dumpling"
  | "taco"
  | "croissant"
  | "cannoli"
  | "flan"
  | "dateCake"
  | "fork"
  | "spoon"
  | "samosa"
  | "naan"
  | "lassi"
  | "lime"
  | "herbs"
  | "pretzel"
  | "baguette"
  | "crepe"
  | "chaat";

export type FoodSpot = {
  id: string;
  icon: FoodId;
  label: string;
  /** Degrees. 0 is the right, -90 is the top. */
  angle: number;
  /** Distance from centre, as a percent of the stage. */
  radius: number;
  /** Parallax depth. Higher moves more and reads as closer. */
  depth: number;
  tilt: number;
  bob: number;
  delay: number;
};

export type Stop = {
  id: "india" | "thailand" | "europe" | "bakery";
  name: string;
  short: string;
  subtitle: string;
  bg: string;
  burst: string;
  burstAlt: string;
  ink: string;
  kicker: string;
  stamp: string;
  foods: FoodSpot[];
};
