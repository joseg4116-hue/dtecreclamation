// Growth timeline bars (home page "Natives grow on their own schedule").
// Months are 1–12. `end` is inclusive, and .5 means mid-month.
// [CONFIRM growth bars with seed supplier] — these are illustrative.

export type Bar = { start: number; end: number; label?: string };
export type Row = { name: string; color: "charcoal" | "teal" | "yellow"; bars: Bar[] };

export const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const growthRows: Row[] = [
  { name: "We seed", color: "charcoal", bars: [{ start: 1, end: 12, label: "Year-round — as soon as your site is ready" }] },
  { name: "Cool-season growth", color: "teal", bars: [{ start: 3, end: 5 }, { start: 9, end: 10.5 }] },
  { name: "Warm-season growth", color: "yellow", bars: [{ start: 5, end: 8.5 }] },
];
