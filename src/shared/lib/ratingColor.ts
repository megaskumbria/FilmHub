export const ratingColor = (value: number) => {
  if (value >= 8) return "text-success";
  if (value >= 7) return "text-emerald-accent";
  if (value >= 5) return "text-gold";
  return "text-destructive";
};
