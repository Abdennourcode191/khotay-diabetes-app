export const DIABETES_TYPE_LABEL: Record<string, string> = {
  type1: "النوع الأول",
  type2: "النوع الثاني",
  other: "نوع آخر",
  unsure: "لست متأكدًا",
};

export const DIABETES_TYPES = Object.entries(DIABETES_TYPE_LABEL).map(([value, label]) => ({
  value,
  label,
}));

// The rough answer given during onboarding
export const TIMEFRAME_LABEL: Record<string, string> = {
  "last-year": "خلال السنة الماضية",
  "1-5-years": "من سنة إلى 5 سنوات",
  "over-5-years": "منذ أكثر من 5 سنوات",
  "prefer-not": "غير محددة",
};
