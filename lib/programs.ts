export type ProgramKey = "health" | "training" | "agriculture" | "media";

export interface MinistryProgram {
  key: ProgramKey;
  href: string;
  icon: string;
  color: string;
}

export const ministries: MinistryProgram[] = [
  {
    key: "health",
    href: "/programs/health",
    icon: "heart",
    color: "from-emerald-600 to-emerald-800",
  },
  {
    key: "training",
    href: "/programs/training",
    icon: "book",
    color: "from-amber-600 to-amber-800",
  },
  {
    key: "agriculture",
    href: "/programs/agriculture",
    icon: "leaf",
    color: "from-lime-600 to-lime-800",
  },
  {
    key: "media",
    href: "/programs/media",
    icon: "radio",
    color: "from-teal-600 to-teal-800",
  },
];

export const homeProgramKeys = [
  "yearRoundMission",
  "mobileTraining",
  "rise",
  "naturalTreatment30",
  "longTermTreatment",
  "followUpTreatment",
  "communityService",
  "agricultureProgram",
  "bakery",
  "farmProducts",
  "christianMedia",
  "parousiaEnterprise",
  "healthExpo",
  "literatureEvangelism",
  "mediaEvangelism",
  "prisonService",
  "trainingChildren",
  "familyCounseling",
  "childrenGuidance",
] as const;

export type HomeProgramKey = (typeof homeProgramKeys)[number];
